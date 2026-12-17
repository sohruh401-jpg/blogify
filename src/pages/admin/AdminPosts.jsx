import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import PostsTable from "../../components/admin/PostsTable";
import { ErrorState } from "../../components/Status";
import { PlusIcon, SearchIcon } from "../../components/Icons";

function AdminPosts() {
  const { posts, categories, loading, error, reload } = useBlog();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = posts.filter((p) => {
    const bySearch = p.title.toLowerCase().includes(search.trim().toLowerCase());
    const byCategory = category === "All" || p.category === category;
    const byStatus = status === "All" || p.status === status;
    return bySearch && byCategory && byStatus;
  });

  return (
    <div className="admin-page">
      <div className="admin-head row">
        <div>
          <h1>Posts</h1>
          <p>All your blog posts in one place</p>
        </div>
        <Link to="/admin/create" className="a-btn a-btn-primary">
          <PlusIcon size={16} /> Create Post
        </Link>
      </div>

      {location.state?.message && <p className="notice">{location.state.message}</p>}

      <section className="panel">
        <div className="filters">
          <label className="a-search">
            <SearchIcon size={16} />
            <input
              type="text"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <select className="a-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select className="a-select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="All">All statuses</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
        </div>

        {loading ? <p className="table-empty">Loading posts…</p> : error ? <ErrorState message={error} onRetry={reload} /> : <PostsTable posts={filtered} showViews />}
        <p className="table-count">
          Showing {filtered.length} of {posts.length} posts
        </p>
      </section>
    </div>
  );
}

export default AdminPosts;
