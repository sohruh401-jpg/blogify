import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useBlog, formatDate, readingTime } from "../../context/BlogContext";
import * as api from "../../api/blogApi";
import PostCard from "../../components/PostCard";
import {
  ArrowLeft,
  CalendarIcon,
  EyeIcon,
  ClockIcon,
  ThumbUpIcon,
  ThumbDownIcon,
  ShareIcon,
} from "../../components/Icons";
import { ErrorState } from "../../components/Status";
import NotFound from "./NotFound";
import { onImageError } from "../../components/imageFallback";

function PostDetail() {
  const { id } = useParams();
  const { publishedPosts } = useBlog();

  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [reaction, setReaction] = useState(null);
  const [copied, setCopied] = useState(false);

  // The full post (with its whole text) and related posts come from the API
  useEffect(() => {
    let alive = true;
    setReaction(null);
    setStatus("loading");
    api
      .getPost(id)
      .then((data) => {
        if (!alive) return;
        setPost(data.post);
        setRelated(data.related);
        setStatus("ready");
      })
      .catch((err) => {
        if (!alive) return;
        // 404 = the post really does not exist; anything else = connection/server problem
        if (err.status === 404) return setStatus("missing");
        setLoadError(api.errorMessage(err, "Could not load this post."));
        setStatus("error");
      });
    return () => {
      alive = false;
    };
  }, [id, attempt]);

  if (status === "missing") return <NotFound />;
  if (status === "error") {
    return (
      <section className="section">
        <div className="container">
          <ErrorState message={loadError} onRetry={() => setAttempt((n) => n + 1)} />
        </div>
      </section>
    );
  }

  if (status === "loading" || !post) {
    return (
      <article className="post-detail">
        <div className="container">
          <div className="article skeleton" aria-busy="true">
            <div className="sk sk-line short" />
            <div className="sk sk-title" />
            <div className="sk sk-line half" />
            <div className="sk sk-hero" />
            <div className="sk sk-line" />
            <div className="sk sk-line" />
          </div>
        </div>
      </article>
    );
  }

  const authorName = post.author || "Blogify Author";
  const paragraphs = post.body.split(/\n\s*\n/).filter(Boolean);
  const likes = post.likes + (reaction === "like" ? 1 : 0);
  const dislikes = post.dislikes + (reaction === "dislike" ? 1 : 0);

  const fallback = publishedPosts.filter((p) => p.id !== post.id && p.category === post.category);
  const relatedPosts = (related.length ? related : fallback).slice(0, 3);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <article className="post-detail">
        <div className="container">
          <Link to="/posts" className="back-link">
            <ArrowLeft size={16} /> Back to Posts
          </Link>

          <div className="article">
            <span className="badge badge-static">{post.category}</span>
            <h1>{post.title}</h1>

            <div className="author-row">
              <span className="avatar avatar-letter">{authorName.charAt(0)}</span>
              <div>
                <strong>{authorName}</strong>
                <div className="meta">
                  <span>
                    <CalendarIcon size={14} /> {formatDate(post.date)}
                  </span>
                  <span>
                    <ClockIcon size={14} /> {readingTime(post.body)} min read
                  </span>
                  <span>
                    <EyeIcon size={14} /> {post.views.toLocaleString("en-US")} views
                  </span>
                </div>
              </div>
            </div>

            <img className="article-img" src={post.image} alt={post.title} onError={onImageError} />

            <div className="article-body">
              {paragraphs.map((text, i) => (
                <p key={i} className={i === 0 ? "lead" : undefined}>
                  {text}
                </p>
              ))}
            </div>

            {post.tags.length > 0 && (
              <div className="tag-list">
                {post.tags.map((tag) => (
                  <span key={tag} className="tag">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="article-actions">
              <div className="reactions">
                <button
                  className={reaction === "like" ? "react-btn active" : "react-btn"}
                  onClick={() => setReaction(reaction === "like" ? null : "like")}
                  aria-pressed={reaction === "like"}
                >
                  <ThumbUpIcon size={16} /> {likes}
                </button>
                <button
                  className={reaction === "dislike" ? "react-btn active" : "react-btn"}
                  onClick={() => setReaction(reaction === "dislike" ? null : "dislike")}
                  aria-pressed={reaction === "dislike"}
                >
                  <ThumbDownIcon size={16} /> {dislikes}
                </button>
              </div>
              <button className="react-btn" onClick={share}>
                <ShareIcon size={16} /> {copied ? "Link copied!" : "Share"}
              </button>
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="section section-gray">
          <div className="container related">
            <h2 className="related-title">Related Posts</h2>
            <div className="posts-grid">
              {relatedPosts.map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default PostDetail;
