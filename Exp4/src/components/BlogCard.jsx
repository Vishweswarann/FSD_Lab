import { Link } from "react-router-dom";
import "./BlogCard.css";

function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <div className="blog-card-header">
        <span className="blog-category">{post.category}</span>
        <span className="blog-read-time">{post.readTime} read</span>
      </div>
      <h3 className="blog-title">
        <Link to={`/post/${post.id}`}>{post.title}</Link>
      </h3>
      <p className="blog-excerpt">{post.excerpt}</p>

      <div className="blog-card-footer">
        <div className="blog-meta">
          <span className="blog-author">By {post.author}</span>
          <span className="blog-date">{post.date}</span>
        </div>
        <Link to={`/post/${post.id}`} className="read-more">
          Read More →
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;
