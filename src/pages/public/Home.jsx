import { Link } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import { PostsSkeleton, ErrorState } from "../../components/Status";
import PostCard from "../../components/PostCard";
import HeroIllustration from "../../components/HeroIllustration";
import { ArrowRight, ZapIcon, ShieldIcon, SettingsIcon } from "../../components/Icons";

const features = [
  {
    icon: <ZapIcon size={18} />,
    title: "Fast",
    text: "Lightning-fast performance with modern web technologies for the best reading experience.",
  },
  {
    icon: <ShieldIcon size={18} />,
    title: "Secure",
    text: "Your data is protected with industry-standard security practices and encryption.",
  },
  {
    icon: <SettingsIcon size={18} />,
    title: "Easy to Manage",
    text: "Intuitive admin dashboard makes content management effortless and enjoyable.",
  },
];

function Home() {
  const { publishedPosts, loading, error, reload } = useBlog();
  const latestPosts = publishedPosts.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>
              Create, Read,
              <br />
              <span className="gradient-text">Inspire.</span>
            </h1>
            <p>
              Discover stories written by amazing people. Share your knowledge and inspire
              others with your unique perspective.
            </p>
            <div className="hero-btns">
              <Link to="/posts" className="btn btn-primary">
                Explore Posts <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="btn btn-outline">
                Get Started
              </Link>
            </div>
          </div>

          <div className="hero-card">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h2>Why Choose Blogify?</h2>
            <p>
              Built with modern technologies and best practices to provide the best blogging
              experience.
            </p>
          </div>

          <div className="features">
            {features.map((item) => (
              <div className="feature-card" key={item.title}>
                <span className="feature-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST POSTS */}
      <section className="section section-gray">
        <div className="container">
          <div className="section-head row">
            <div>
              <h2>Latest Posts</h2>
              <p>Check out our most recent articles</p>
            </div>
            <Link to="/posts" className="btn btn-outline btn-sm">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <PostsSkeleton count={3} />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : (
            <div className="posts-grid">
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
