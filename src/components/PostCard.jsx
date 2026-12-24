import { Link } from "react-router-dom";
import { CalendarIcon, ArrowRight } from "./Icons";
import { formatDate, makeExcerpt } from "../context/BlogContext";
import { onImageError } from "./imageFallback";

function PostCard({ post }) {
  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-card-img">
        <img src={post.image} alt={post.title} loading="lazy" onError={onImageError} />
        <span className="badge">{post.category}</span>
      </Link>

      <div className="post-card-body">
        <p className="post-date">
          <CalendarIcon size={14} />
          {formatDate(post.date)}
        </p>
        <h3>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h3>
        <p className="post-excerpt">{makeExcerpt(post.body)}</p>
        <Link to={`/posts/${post.id}`} className="read-more">
          Read more <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
