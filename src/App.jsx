import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));
const ArticleDetailPage = lazy(() => import("./pages/ArticleDetailPage"));
const SearchPage = lazy(() => import("./pages/SearchPage"));

function App() {
  return (
    <Router>
      <Suspense
        fallback={
          <div className="app-loading" role="status" aria-live="polite">
            Loading news portal...
          </div>
        }
      >
        <Routes>
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/article/:id" element={<ArticleDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/" element={<Navigate to="/articles" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
