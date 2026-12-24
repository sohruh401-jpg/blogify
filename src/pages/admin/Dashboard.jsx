import { useEffect, useState } from "react";
import { useBlog } from "../../context/BlogContext";
import PostsTable from "../../components/admin/PostsTable";
import { ErrorState } from "../../components/Status";
import { FileTextIcon, LayersIcon, TrendingUpIcon, EyeIcon } from "../../components/Icons";

function shortNumber(n) {
  return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(n);
}

function Dashboard() {
  const { posts, categories, user, loading, error, reload, checkSession } = useBlog();
  const [server, setServer] = useState(null);

  // Numbers come from the API's /stats; until they arrive they are counted from the post list
  useEffect(() => {
    let alive = true;
    checkSession()
      .then((data) => alive && setServer(data))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [checkSession, posts]);

  const total = server?.totalPosts ?? posts.length;
  const published = server?.published ?? posts.filter((p) => p.status === "Published").length;
  const drafts = server?.drafts ?? total - published;
  const totalViews = server?.totalViews ?? posts.reduce((sum, p) => sum + (p.views || 0), 0);
  const recent = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);

  const stats = [
    { label: "Total Posts", value: total, change: `${categories.length} categories`, icon: <FileTextIcon size={18} />, tone: "indigo" },
    { label: "Published", value: published, change: total ? `${Math.round((published / total) * 100)}%` : "0%", icon: <LayersIcon size={18} />, tone: "purple" },
    { label: "Drafts", value: drafts, change: "not public", icon: <EyeIcon size={18} />, tone: "indigo" },
    { label: "Total Views", value: shortNumber(totalViews), change: "all posts", icon: <TrendingUpIcon size={18} />, tone: "green" },
  ];

  return (
    <div className="admin-page">
      <div className="admin-head">
        <h1>Dashboard</h1>
        <p>Welcome back{user ? `, ${user.name}` : ""}! Here's an overview of your blog.</p>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-top">
              <span className={`stat-icon ${s.tone}`}>{s.icon}</span>
              <span className="stat-change">{s.change}</span>
            </div>
            <strong>{s.value}</strong>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Recent Posts</h2>
          <p>Manage and monitor your latest content</p>
        </div>
        {loading ? <p className="table-empty">Loading posts…</p> : error ? <ErrorState message={error} onRetry={reload} /> : <PostsTable posts={recent} />}
      </section>
    </div>
  );
}

export default Dashboard;
