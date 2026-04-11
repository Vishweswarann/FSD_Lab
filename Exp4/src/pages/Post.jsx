import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { blogPosts } from "../data/posts";
import "./Post.css";

function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === parseInt(id));

  // Redirect if post not found
  useEffect(() => {
    if (!post) {
      navigate("/blog");
    }
  }, [post, navigate]);

  if (!post) {
    return null;
  }

  // Get related posts (same category, excluding current)
  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 2);

  return (
    <div className="post-page">
      <div className="post-container">
        {/* Back button */}
        <Link to="/blog" className="back-link">
          ← Back to Blog
        </Link>

        {/* Post Header */}
        <header className="post-header">
          <span className="post-category">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="post-meta">
            <span className="post-author">By {post.author}</span>
            <span className="post-date">{post.date}</span>
            <span className="post-read-time">{post.readTime} read</span>
          </div>
        </header>

        {/* Post Content */}
        <article className="post-content">
          <p className="post-excerpt">{post.excerpt}</p>
          <div className="post-body">
            {post.content.split(". ").map((sentence, index) => (
              <p key={index}>{sentence}.</p>
            ))}
            {/* Simulated longer content */}
            <p>
              This is an example blog post demonstrating React Router,
              dynamic routing with useParams, and component-based architecture.
              In a real application, you would fetch this data from an API.
            </p>
            <p>
              React makes building single-page applications easy with its
              declarative routing system. Each page is a component, and
              navigation happens without page reloads.
            </p>
          </div>
        </article>

        {/* Post Footer */}
        <footer className="post-footer">
          <div className="post-tags">
            <strong>Tags:</strong>
            <span className="tag">{post.category}</span>
            <span className="tag">Tutorial</span>
            <span className="tag">Web Dev</span>
          </div>
        </footer>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="related-posts">
            <h2>Related Posts</h2>
            <div className="related-grid">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  to={`/post/${related.id}`}
                  className="related-card"
                >
                  <span className="related-category">{related.category}</span>
                  <h3>{related.title}</h3>
                  <p>{related.excerpt.substring(0, 80)}...</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default Post;
