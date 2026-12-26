import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import * as api from "../../api/blogApi";
import PostCard from "../../components/PostCard";
import { PostsSkeleton, ErrorState } from "../../components/Status";
import { SearchIcon } from "../../components/Icons";

const PAGE_SIZE = 9;

// Search, category filter and "load more" are all done by the server (GET /posts?search=&category=&page=)
function Posts() {
  const [params, setParams] = useSearchParams();
  const active = params.get("category") || "All";
  const query = params.get("q") || "";

  const [search, setSearch] = useState(query);
  const [categories, setCategories] = useState([]);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const requestId = useRef(0);

  // Category tabs with post counts from GET /categories
  useEffect(() => {
    api
      .getCategories()
      .then((list) => setCategories(Array.isArray(list) ? list : []))
      .catch(() => setCategories([]));
  }, []);

  // Typing in the search box updates the address (?q=) after a short pause
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() === query) return;
      const next = new URLSearchParams(params);
      if (search.trim()) next.set("q", search.trim());
      else next.delete("q");
      setParams(next, { replace: true });
    }, 400);
    return () => clearTimeout(timer);
  }, [search, query, params, setParams]);

  // First page whenever the search or the category changes
  useEffect(() => {
    const id = ++requestId.current;
    setStatus("loading");
    api
      .searchPosts({ search: query, category: active, page: 1, limit: PAGE_SIZE })
      .then((data) => {
        if (id !== requestId.current) return; // an older request finished late — ignore it
        setPosts(data.posts);
        setPage(1);
        setPages(data.pages);
        setTotal(data.total);
        setStatus("ready");
      })
      .catch((err) => {
        if (id !== requestId.current) return;
        setError(api.errorMessage(err, "Could not load posts."));
        setStatus("error");
      });
  }, [query, active, attempt]);

  const loadMore = async () => {
    const id = requestId.current;
    setLoadingMore(true);
    try {
      const data = await api.searchPosts({ search: query, category: active, page: page + 1, limit: PAGE_SIZE });
      if (id !== requestId.current) return;
      setPosts((current) => {
        const seen = new Set(current.map((p) => p.id));
        return current.concat(data.posts.filter((p) => !seen.has(p.id)));
      });
      setPage(data.page);
      setPages(data.pages);
    } catch (err) {
      setError(api.errorMessage(err, "Could not load more posts."));
    } finally {
      setLoadingMore(false);
    }
  };

  const changeTab = (name) => {
    const next = new URLSearchParams(params);
    if (name === "All") next.delete("category");
    else next.set("category", name);
    setParams(next, { replace: true });
  };

  const tabs = [{ name: "All", count: categories.reduce((sum, c) => sum + (c.count || 0), 0) }, ...categories];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Explore Our Posts</h1>
          <p>Discover amazing content from talented writers across various topics</p>

          <label className="search">
            <SearchIcon size={16} />
            <input
              type="search"
              placeholder="Search posts..."
              aria-label="Search posts"
              maxLength={100}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {categories.length > 0 && (
            <div className="tabs" role="tablist">
              {tabs.map((cat) => (
                <button
                  key={cat.name}
                  role="tab"
                  aria-selected={active === cat.name}
                  className={active === cat.name ? "tab active" : "tab"}
                  onClick={() => changeTab(cat.name)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {status === "loading" ? (
            <PostsSkeleton count={6} />
          ) : status === "error" ? (
            <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />
          ) : posts.length > 0 ? (
            <>
              {query && (
                <p className="results-note">
                  {total} result{total === 1 ? "" : "s"} for “{query}”
                </p>
              )}
              <div className="posts-grid">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              {page < pages && (
                <div className="load-more">
                  <button className="btn btn-outline" onClick={loadMore} disabled={loadingMore}>
                    {loadingMore ? "Loading…" : "Load more posts"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="empty">{query ? `No posts found for “${query}”. Try another search.` : "No posts in this category yet."}</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Posts;
