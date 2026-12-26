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

const TIMEOUT_MS = 15000;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// One HTTP call with a time limit. Network problems become ApiError with status 0.
async function send(path, options) {
  const token = getToken();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let res;
  try {
    res = await fetch(BASE_URL + path, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError("Network error", 0);
  } finally {
    clearTimeout(timer);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(data?.message || `Request failed (${res.status})`, res.status);
  return data;
}

// GET requests are retried once if the network or the server fails for a moment
async function request(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  try {
    return await send(path, options);
  } catch (err) {
    const temporary = err.status === 0 || err.status >= 500;
    if (method !== "GET" || !temporary) throw err;
    await wait(800);
    return send(path, options);
  }
}

// A message that can be shown to the user for any failed request
export function errorMessage(err, fallback = "Something went wrong. Please try again.") {
  if (!err) return fallback;
  if (err.status === 0) return "No connection to the server. Check your internet and try again.";
  if (err.status === 401 || err.status === 403) return "Your session has expired. Please log in again.";
  if (err.status === 404) return "Not found. It may have been deleted.";
  if (err.status === 413) return "The image is too large. Please choose a smaller one.";
  if (err.status >= 500) return "The server is not responding right now. Please try again in a minute.";
  return err.message || fallback;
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
// Reads every page of a list (the API returns posts page by page)
async function getAllPages(query) {
  const first = await request(`/posts?limit=100&page=1${query}`);
  let posts = first.posts || [];
  for (let page = 2; page <= (first.pages || 1); page++) {
    const next = await request(`/posts?limit=100&page=${page}${query}`);
    posts = posts.concat(next.posts || []);
  }
  return posts;
}

export async function getPosts() {
  let posts = await getAllPages("");
  // A logged-in admin also gets the drafts
  if (getToken()) {
    const drafts = await getAllPages("&status=Draft").catch(() => []);
    const seen = new Set(posts.map((p) => String(p.id)));
    posts = posts.concat(drafts.filter((p) => !seen.has(String(p.id))));
  }
  return posts.map(normalizePost);
}

// One page of posts with the server's own search, category filter and paging
export async function searchPosts({ search = "", category = "all", page = 1, limit = 9 } = {}) {
  // status=Published: a logged-in admin would otherwise also get drafts in the public list
  const params = new URLSearchParams({ page, limit, status: "Published" });
  if (search.trim()) params.set("search", search.trim());
  if (category && category !== "All") params.set("category", category);
  const data = await request(`/posts?${params}`);
  return {
    posts: (data.posts || []).map(normalizePost).filter((p) => p.status === "Published"),
    total: data.total ?? 0,
    page: data.page ?? page,
    pages: data.pages ?? 1,
  };
}

// Categories with the number of posts in each
export async function getCategories() {
  return request("/categories");
}

// Dashboard numbers (admin only) — also tells us whether the saved token still works
export async function getStats() {
  return request("/stats");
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
