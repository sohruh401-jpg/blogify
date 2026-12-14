import { Link, useParams } from "react-router-dom";
import posts from "../../data/posts";
import PostCard from "../../components/PostCard";
import { ArrowLeft, UserIcon, CalendarIcon } from "../../components/Icons";
import NotFound from "./NotFound";

function PostDetail() {
  const { id } = useParams();
  const post = posts.find((item) => item.id === Number(id));

  if (!post) return <NotFound />;

  const related = posts.filter((item) => item.id !== post.id).slice(0, 2);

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

            <div className="meta">
              <span>
                <UserIcon size={15} /> {post.author}
              </span>
              <span>
                <CalendarIcon size={15} /> {post.date}
              </span>
            </div>

            <img className="article-img" src={post.image} alt={post.title} />

            <div className="article-body">
              <p className="lead">{post.intro}</p>
              {post.sections.map((section) => (
                <div key={section.title}>
                  <h2>{section.title}</h2>
                  <p>{section.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>

      <section className="section section-gray">
        <div className="container related">
          <h2 className="related-title">Related Posts</h2>
          <div className="posts-grid two">
            {related.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default PostDetail;
