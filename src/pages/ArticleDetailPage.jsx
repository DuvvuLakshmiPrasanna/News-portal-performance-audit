import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import featuredArticle from "../data/featuredArticle";

export default function ArticleDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState(id === "1" ? featuredArticle : null);
  const [isLoading, setIsLoading] = useState(id !== "1");

  useEffect(() => {
    let isActive = true;

    if (id === "1") {
      setArticle(featuredArticle);
      setIsLoading(false);
      return () => {
        isActive = false;
      };
    }

    setIsLoading(true);

    import("../data/articles")
      .then(({ default: articles }) => {
        if (!isActive) {
          return;
        }

        const nextArticle =
          articles.find((item) => item.id === Number(id)) || null;
        setArticle(nextArticle);
        setIsLoading(false);
      })
      .catch(() => {
        if (!isActive) {
          return;
        }

        setArticle(null);
        setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="article-detail-page">
        <header className="header">
          <Link
            to="/articles"
            className="back-button"
            data-testid="back-to-articles"
          >
            ← Back to Articles
          </Link>
        </header>
        <main className="main-content" role="main">
          <p>Loading article...</p>
        </main>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="article-detail-page">
        <header className="header">
          <h1>Article Not Found</h1>
        </header>
        <main className="main-content">
          <p>The article you're looking for doesn't exist.</p>
          <Link to="/articles" className="back-button">
            Back to Articles
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="article-detail-page">
      <header className="header">
        <Link
          to="/articles"
          className="back-button"
          data-testid="back-to-articles"
        >
          ← Back to Articles
        </Link>
      </header>

      <article
        className="article-detail"
        role="article"
        aria-labelledby="article-title"
      >
        <img
          src={article.image}
          alt={article.title}
          className="featured-image"
          data-testid="article-featured-image"
          width="400"
          height="250"
          loading="lazy"
        />

        <div className="article-header">
          <h1
            className="article-title"
            id="article-title"
            data-testid="article-title"
          >
            {article.title}
          </h1>

          <div className="article-metadata">
            <span
              className="author"
              data-testid="article-author"
              itemProp="author"
            >
              By {article.author}
            </span>
            <span
              className="date"
              data-testid="article-date"
              itemProp="datePublished"
            >
              {new Date(article.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        <div
          className="article-body"
          data-testid="article-content"
          itemProp="articleBody"
        >
          {article.content.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      <footer className="footer">
        <p>&copy; 2026 News Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}
