import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <div className="article-card" data-testid={`article-card-${article.id}`}>
      <img
        loading="lazy"
        src={article.image}
        alt={article.title}
        className="article-image"
        width="400"
        height="250"
      />
      <div className="article-content">
        <h3
          className="article-title"
          data-testid={`article-title-${article.id}`}
        >
          {article.title}
        </h3>
        <p
          className="article-excerpt"
          data-testid={`article-excerpt-${article.id}`}
        >
          {article.excerpt}
        </p>
        <div className="article-meta">
          <span className="article-author">{article.author}</span>
          <span className="article-date">{article.date}</span>
        </div>
        <Link
          to={`/article/${article.id}`}
          className="article-link"
          data-testid={`article-link-${article.id}`}
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}
