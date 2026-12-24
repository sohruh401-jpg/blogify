import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import * as api from "../api/blogApi";

const USER_KEY = "blogify_user";

const BlogContext = createContext(null);

function loadUser() {
  try {
    const saved = localStorage.getItem(USER_KEY);
    return saved && api.getToken() ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(loadUser);
  const loaded = useRef(false);

  // Posts come from the server, so they are the same for every visitor.
  // A logged-in admin also gets the drafts.
  // The first load shows skeletons; later reloads (after an admin change) happen quietly
  const loadPosts = useCallback(async () => {
    setError("");
    try {
      setPosts(await api.getPosts());
      loaded.current = true;
    } catch (err) {
      // keep showing the posts we already have; show an error only if there is nothing yet
      if (!loaded.current) setError(api.errorMessage(err, "Could not load posts."));
    } finally {
      setLoading(false);
    }
  }, []);

  const retry = useCallback(() => {
    setLoading(true);
    return loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts, user]);

  const categories = useMemo(() => {
    const counts = {};
    posts.forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1));
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  }, [posts]);

  // expired = true when the server said the token is no longer valid
  const [sessionExpired, setSessionExpired] = useState(false);
  const logout = useCallback((expired = false) => {
    api.removeToken();
    localStorage.removeItem(USER_KEY);
    setSessionExpired(expired === true);
    setUser(null);
  }, []);

  // Asks the server whether the saved token still works (returns dashboard stats)
  const checkSession = useCallback(async () => {
    try {
      return await api.getStats();
    } catch (err) {
      if (err.status === 401 || err.status === 403) logout(true);
      throw err;
    }
  }, [logout]);

  // Runs a request that needs the admin token; an expired token logs the admin out
  const adminRequest = async (fn) => {
    try {
      const result = await fn();
      await loadPosts();
      return result;
    } catch (err) {
      if (err.status === 401 || err.status === 403) logout(true);
      throw err;
    }
  };

  const addPost = (data) => adminRequest(() => api.createPost(data));
  const updatePost = (id, data) => adminRequest(() => api.updatePost(id, data));
  const deletePost = (id) => adminRequest(() => api.deletePost(id));

  const login = async (loginName, password) => {
    const token = await api.login(loginName, password);
    api.saveToken(token);
    const next = { name: loginName.charAt(0).toUpperCase() + loginName.slice(1) };
    localStorage.setItem(USER_KEY, JSON.stringify(next));
    setSessionExpired(false);
    setUser(next);
  };

  const value = {
    posts,
    publishedPosts: posts.filter((p) => p.status === "Published"),
    categories,
    loading,
    error,
    reload: retry,
    addPost,
    updatePost,
    deletePost,
    user,
    login,
    logout,
    checkSession,
    sessionExpired,
    storageError: "",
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
