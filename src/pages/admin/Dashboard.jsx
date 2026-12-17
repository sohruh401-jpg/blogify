import { useBlog } from "../../context/BlogContext";
import PostsTable from "../../components/admin/PostsTable";
import { ErrorState } from "../../components/Status";
import { FileTextIcon, LayersIcon, TrendingUpIcon, UsersIcon } from "../../components/Icons";

function shortNumber(n) {
  return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(n);
}

function Dashboard() {
  const { posts, categories, user, loading, error, reload } = useBlog();
  const authors = new Set(posts.map((p) => p.userId).filter(Boolean)).size;

  const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);
  const recent = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);

  const stats = [
    { label: "Total Posts", value: posts.length, change: "+12%", icon: <FileTextIcon size={18} />, tone: "indigo" },
    { label: "Categories", value: categories.length, change: "+2", icon: <LayersIcon size={18} />, tone: "purple" },
    { label: "Total Views", value: shortNumber(totalViews), change: "+23%", icon: <TrendingUpIcon size={18} />, tone: "green" },
    { label: "Authors", value: authors, change: "+8%", icon: <UsersIcon size={18} />, tone: "indigo" },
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
