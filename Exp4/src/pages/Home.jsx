import { Link } from "react-router-dom";
import BlogList from "../components/BlogList";
import { blogPosts } from "../data/posts";
import "./Home.css";

function Home() {
  // Get the 3 most recent posts
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to AutoBlog</h1>
          <p>
            Discover insightful articles about classic cars, performance driving,
            restoration projects, and automotive culture. Fuel your passion for everything on wheels.
          </p>
          <Link to="/blog" className="hero-button">
            Explore All Posts
          </Link>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="featured-posts">
        <div className="section-header">
          <h2>Recent Posts</h2>
          <Link to="/blog" className="view-all">View All →</Link>
        </div>
        <BlogList posts={recentPosts} />
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2>Popular Topics</h2>
        <div className="categories-grid">
          {["Restoration", "Car Culture", "Motorsport", "Tuning", "EVs"].map(
            (category) => (
              <Link
                key={category}
                to={`/blog?category=${category}`}
                className="category-card"
              >
                {category}
              </Link>
            )
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
