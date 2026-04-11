import { useState, useMemo } from "react";
import BlogList from "../components/BlogList";
import { blogPosts, categories } from "../data/posts";
import "./Blog.css";

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter posts based on selected category
  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") {
      return blogPosts;
    }
    return blogPosts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="blog-page">
      <div className="blog-header">
        <h1>All Blog Posts</h1>
        <p>Explore {blogPosts.length} articles on web development</p>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        <p>Filter by category:</p>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="results-info">
        Showing {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}
        {selectedCategory !== "All" && ` in ${selectedCategory}`}
      </div>

      {/* Blog List */}
      <BlogList posts={filteredPosts} />
    </div>
  );
}

export default Blog;
