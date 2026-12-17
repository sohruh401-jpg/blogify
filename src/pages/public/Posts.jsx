import { useState } from "react";
import { useBlog } from "../../context/BlogContext";
import PostCard from "../../components/PostCard";
import { PostsSkeleton, ErrorState } from "../../components/Status";
import { SearchIcon } from "../../components/Icons";

const PAGE_SIZE = 9;

function Posts() {
  const { publishedPosts: posts, categories, loading, error, reload } = useBlog();
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const tabs = ["All", ...categories.slice(0, 6)];

  const filtered = posts.filter((post) => {
    const byCategory = active === "All" || post.category === active;
    const text = (post.title + " " + post.body + " " + post.tags.join(" ")).toLowerCase();
    const bySearch = text.includes(search.trim().toLowerCase());
    return byCategory && bySearch;
  });

  const shown = filtered.slice(0, visible);

  const changeTab = (cat) => {
    setActive(cat);
    setVisible(PAGE_SIZE);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Explore Our Posts</h1>
          <p>Discover amazing content from talented writers across various topics</p>

          <label className="search">
            <SearchIcon size={16} />
            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisible(PAGE_SIZE);
              }}
            />
          </label>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!loading && !error && (
            <div className="tabs">
              {tabs.map((cat) => (
                <button key={cat} className={active === cat ? "tab active" : "tab"} onClick={() => changeTab(cat)}>
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <PostsSkeleton count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : shown.length > 0 ? (
            <>
              <div className="posts-grid">
                {shown.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              {visible < filtered.length && (
                <div className="load-more">
                  <button className="btn btn-outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    Load more posts
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="empty">No posts found. Try another search.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Posts;
