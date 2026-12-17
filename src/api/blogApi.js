// All network requests of the app live here — DummyJSON (https://dummyjson.com)
const BASE_URL = "https://dummyjson.com";

async function request(path, options = {}) {
  const res = await fetch(BASE_URL + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

const capitalize = (s = "") => s.charAt(0).toUpperCase() + s.slice(1);

// DummyJSON posts have no date or picture, so each post gets a fixed one based on its id
function fakeDate(id) {
  const d = new Date(Date.UTC(2025, 10, 30) - (id - 1) * 86400000);
  return d.toISOString().slice(0, 10);
}

export function postImageUrl(id) {
  return `https://picsum.photos/seed/blogify-${id}/1200/750`;
}

export function normalizePost(p) {
  return {
    id: p.id,
    title: p.title,
    body: p.body,
    tags: p.tags || [],
    category: capitalize(p.tags?.[0] || "General"),
    views: p.views ?? 0,
    likes: p.reactions?.likes ?? 0,
    dislikes: p.reactions?.dislikes ?? 0,
    userId: p.userId,
    date: fakeDate(p.id),
    image: postImageUrl(p.id),
    status: "Published",
    source: "api",
  };
}

export async function getPosts(limit = 30) {
  const data = await request(`/posts?limit=${limit}`);
  return data.posts.map(normalizePost);
}

export async function getPost(id) {
  return normalizePost(await request(`/posts/${id}`));
}

export async function getComments(postId) {
  const data = await request(`/posts/${postId}/comments`);
  return data.comments;
}

export async function getUser(userId) {
  return request(`/users/${userId}?select=firstName,lastName,username,image,company`);
}

export function createPost(post) {
  return request("/posts/add", {
    method: "POST",
    body: JSON.stringify({ title: post.title, body: post.body, tags: [post.category.toLowerCase()], userId: 1 }),
  });
}

export function updatePost(id, post) {
  return request(`/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify({ title: post.title, body: post.body }),
  });
}

export function deletePost(id) {
  return request(`/posts/${id}`, { method: "DELETE" });
}
