import { useState } from "react";
import posts, { categories } from "../../data/posts";
import PostCard from "../../components/PostCard";
import { SearchIcon } from "../../components/Icons";

function Posts() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("All");

  const filtered = posts.filter((post) => {
    const byCategory = active === "All" || post.category === active;
    const text = (post.title + " " + post.excerpt).toLowerCase();
    const bySearch = text.includes(search.trim().toLowerCase());
    return byCategory && bySearch;
  });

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
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={active === cat ? "tab active" : "tab"}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="posts-grid">
              {filtered.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="empty">No posts found. Try another search.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Posts;
