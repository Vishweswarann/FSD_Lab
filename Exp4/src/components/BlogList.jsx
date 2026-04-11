import BlogCard from "./BlogCard";
import "./BlogList.css";

function BlogList({ posts }) {
  return (
    <div className="blog-list">
      {posts.length === 0 ? (
        <p className="no-posts">No posts found.</p>
      ) : (
        posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))
      )}
    </div>
  );
}

export default BlogList;
