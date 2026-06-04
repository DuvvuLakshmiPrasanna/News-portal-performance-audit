import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import articleSummaries from "../data/articleSummaries";

export default function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="articles-page">
      <header className="header" role="banner">
        <h1>News Portal</h1>
        <p className="tagline">Stay informed with the latest news</p>
      </header>

      <div
        className="search-section"
        role="search"
        aria-label="Search articles"
      >
        <form onSubmit={handleSearch} className="search-form">
          <label htmlFor="search-input" className="sr-only">
            Search articles
          </label>
          <input
            id="search-input"
            type="text"
            className="search-input"
            data-testid="search-input"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search articles by keyword"
          />
          <button
            type="submit"
            className="search-button"
            data-testid="search-button"
            aria-label="Submit search"
          >
            Search
          </button>
        </form>
      </div>

      <main className="main-content" role="main">
        <div
          className="articles-list"
          data-testid="articles-list"
          role="region"
          aria-label="Articles list"
        >
          {articleSummaries.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </main>

      <footer className="footer" role="contentinfo">
        <p>&copy; 2026 News Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
