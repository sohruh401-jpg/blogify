// All network requests of the app live here — Blogify API (https://blogify-oquvchi.vercel.app/api/docs)
// Posts are stored on this server, so every visitor sees the same data.
const BASE_URL = "https://blogify-oquvchi.vercel.app/api";
const TOKEN_KEY = "token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(BASE_URL + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(data?.message || `Request failed (${res.status})`, res.status);
  return data;
}

// Turns a post from the API into the shape the components use
export function normalizePost(p) {
  return {
    id: String(p.id),
    title: p.title,
    excerpt: p.excerpt || "",
    body: p.content || p.excerpt || "",
    category: p.category || "General",
    tags: p.category ? [p.category.toLowerCase()] : [],
    image: p.image || `https://picsum.photos/seed/blogify-${p.id}/1200/750`,
    status: p.status || "Published",
    views: p.views ?? 0,
    likes: 0,
    dislikes: 0,
    author: p.author || "Admin",
    date: (p.createdAt || new Date().toISOString()).slice(0, 10),
  };
}

function toApi(post) {
  return {
    title: post.title,
    excerpt: post.excerpt || post.body.replace(/\s+/g, " ").slice(0, 150),
    content: post.body,
    category: post.category,
    image: post.image,
    status: post.status,
  };
}

// ---- auth ----
export async function login(loginName, password) {
  const data = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ login: loginName, password }),
  });
  return data.token;
}

// ---- posts ----
export async function getPosts() {
  const data = await request("/posts?limit=100");
  return data.posts.map(normalizePost);
}

export async function getPost(id) {
  const data = await request(`/posts/${id}`);
  return { post: normalizePost(data.post), related: (data.related || []).map(normalizePost) };
}

export async function createPost(post) {
  return request("/posts", { method: "POST", body: JSON.stringify(toApi(post)) });
}

export async function updatePost(id, post) {
  return request(`/posts/${id}`, { method: "PUT", body: JSON.stringify(toApi(post)) });
}

export async function deletePost(id) {
  return request(`/posts/${id}`, { method: "DELETE" });
}

export const CATEGORIES = ["Technology", "Productivity", "Design"];
