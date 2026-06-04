import { useSearchParams, Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import articles from "../data/articles";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      article.content.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="search-page">
      <header className="header" role="banner">
        <Link to="/articles" className="back-button" aria-label="Back to articles">
          ← Back to Articles
        </Link>
        <h1>Search Results</h1>
      </header>

      <main className="main-content" role="main">
        <div className="search-info" role="region" aria-label="Search information">
          <p className="search-query" data-testid="search-query-display">
            Search results for: <strong>"{query}"</strong>
          </p>
          <p className="results-count" data-testid="results-count">
            Found <strong>{filteredArticles.length}</strong> article
            {filteredArticles.length !== 1 ? "s" : ""}
          </p>
        </div>

        {filteredArticles.length > 0 ? (
          <div
            className="search-results-list"
            data-testid="search-results-list"
            role="region"
            aria-label="Search results"
          >
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>
              No articles found matching your search. Try different keywords.
            </p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2026 News Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
