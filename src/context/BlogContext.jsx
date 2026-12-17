import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as api from "../api/blogApi";

// DummyJSON does not really save changes, so the admin's edits are kept in the browser
// and laid over the posts that come from the API.
const CHANGES_KEY = "blogify_changes";
const USER_KEY = "blogify_user";
const EMPTY_CHANGES = { created: [], updated: {}, deleted: [] };

const BlogContext = createContext(null);

function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function BlogProvider({ children }) {
  const [apiPosts, setApiPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [changes, setChanges] = useState(() => load(CHANGES_KEY, EMPTY_CHANGES));
  const [user, setUser] = useState(() => load(USER_KEY, null));
  const [storageError, setStorageError] = useState("");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setApiPosts(await api.getPosts(30));
    } catch {
      setError("Could not load posts. Check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    try {
      localStorage.setItem(CHANGES_KEY, JSON.stringify(changes));
      setStorageError("");
    } catch {
      setStorageError("Browser storage is full — try a smaller image.");
    }
  }, [changes]);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  const posts = useMemo(() => {
    const fromApi = apiPosts
      .filter((p) => !changes.deleted.includes(p.id))
      .map((p) => ({ ...p, ...changes.updated[p.id] }));
    return [...changes.created, ...fromApi];
  }, [apiPosts, changes]);

  const categories = useMemo(() => {
    const counts = {};
    posts.forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1));
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  }, [posts]);

  const addPost = async (data) => {
    await api.createPost(data);
    const post = {
      id: Date.now(),
      tags: [data.category.toLowerCase()],
      views: 0,
      likes: 0,
      dislikes: 0,
      userId: null,
      author: user?.name || "Admin",
      date: new Date().toISOString().slice(0, 10),
      source: "local",
      ...data,
    };
    setChanges((c) => ({ ...c, created: [post, ...c.created] }));
    return post;
  };

  const updatePost = async (id, data) => {
    const isLocal = changes.created.some((p) => p.id === id);
    if (isLocal) {
      setChanges((c) => ({ ...c, created: c.created.map((p) => (p.id === id ? { ...p, ...data } : p)) }));
      return;
    }
    await api.updatePost(id, data);
    setChanges((c) => ({ ...c, updated: { ...c.updated, [id]: { ...c.updated[id], ...data } } }));
  };

  const deletePost = async (id) => {
    const isLocal = changes.created.some((p) => p.id === id);
    if (isLocal) {
      setChanges((c) => ({ ...c, created: c.created.filter((p) => p.id !== id) }));
      return;
    }
    await api.deletePost(id);
    setChanges((c) => ({ ...c, deleted: [...c.deleted, id] }));
  };

  const login = (email) => {
    const name = email.split("@")[0];
    setUser({ email, name: name.charAt(0).toUpperCase() + name.slice(1) });
  };

  const logout = () => setUser(null);

  const value = {
    posts,
    publishedPosts: posts.filter((p) => p.status === "Published"),
    categories,
    loading,
    error,
    reload: loadPosts,
    addPost,
    updatePost,
    deletePost,
    user,
    login,
    logout,
    storageError,
  };

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
}

export function useBlog() {
  return useContext(BlogContext);
}

export function formatDate(iso) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function makeExcerpt(text, max = 120) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? clean.slice(0, max - 3).trimEnd() + "…" : clean;
}

export function readingTime(text) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
