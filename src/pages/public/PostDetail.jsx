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
  MessageIcon,
} from "../../components/Icons";
import NotFound from "./NotFound";

function PostDetail() {
  const { id } = useParams();
  const { publishedPosts, loading: listLoading } = useBlog();
  const fromList = publishedPosts.find((p) => String(p.id) === id);

  const [post, setPost] = useState(fromList || null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState(fromList ? "ready" : "loading");
  const [reaction, setReaction] = useState(null);
  const [copied, setCopied] = useState(false);

  // The post itself: from the loaded list, or straight from the API (e.g. post #120 opened by link)
  useEffect(() => {
    let alive = true;
    setReaction(null);
    if (fromList) {
      setPost(fromList);
      setStatus("ready");
      return;
    }
    if (listLoading) return;
    if (!/^\d+$/.test(id) || Number(id) > 1000) {
      setStatus("missing");
      return;
    }
    setStatus("loading");
    api
      .getPost(id)
      .then((p) => alive && (setPost(p), setStatus("ready")))
      .catch(() => alive && setStatus("missing"));
    return () => {
      alive = false;
    };
  }, [id, fromList, listLoading]);

  // Author and comments come from the API for posts that live there
  useEffect(() => {
    if (status !== "ready" || !post) return;
    let alive = true;
    setAuthor(null);
    setComments([]);
    if (post.source !== "api") return;
    api.getUser(post.userId).then((u) => alive && setAuthor(u)).catch(() => {});
    api.getComments(post.id).then((c) => alive && setComments(c)).catch(() => {});
    return () => {
      alive = false;
    };
  }, [status, post]);

  if (status === "missing") return <NotFound />;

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

  const authorName = author ? `${author.firstName} ${author.lastName}` : post.author || "Blogify Author";
  const paragraphs = post.body.split(/\n\s*\n/).filter(Boolean);
  const likes = post.likes + (reaction === "like" ? 1 : 0);
  const dislikes = post.dislikes + (reaction === "dislike" ? 1 : 0);

  const sameCategory = publishedPosts.filter((p) => p.id !== post.id && p.category === post.category);
  const related = [...sameCategory, ...publishedPosts.filter((p) => p.id !== post.id && p.category !== post.category)].slice(0, 3);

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
              {author?.image ? (
                <img className="avatar" src={author.image} alt={authorName} />
              ) : (
                <span className="avatar avatar-letter">{authorName.charAt(0)}</span>
              )}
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

            <img className="article-img" src={post.image} alt={post.title} />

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

            {author && (
              <div className="author-card">
                <img className="avatar lg" src={author.image} alt={authorName} />
                <div>
                  <span className="author-label">Written by</span>
                  <strong>{authorName}</strong>
                  <p>
                    @{author.username}
                    {author.company?.title ? ` · ${author.company.title}` : ""}
                  </p>
                </div>
              </div>
            )}

            <section className="comments">
              <h2>
                <MessageIcon size={20} /> Comments ({comments.length})
              </h2>
              {comments.length === 0 ? (
                <p className="comments-empty">No comments yet.</p>
              ) : (
                <ul>
                  {comments.map((c) => (
                    <li key={c.id} className="comment">
                      <span className="avatar avatar-letter sm">{c.user.fullName.charAt(0)}</span>
                      <div>
                        <strong>{c.user.fullName}</strong>
                        <span className="comment-user">@{c.user.username}</span>
                        <p>{c.body}</p>
                        <span className="comment-likes">
                          <ThumbUpIcon size={13} /> {c.likes}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section-gray">
          <div className="container related">
            <h2 className="related-title">Related Posts</h2>
            <div className="posts-grid">
              {related.map((item) => (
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
