import React, { useState, useCallback } from "react";
import {
  ArrowLeft,
  MoreVertical,
  RefreshCw,
  Loader2,
  Calendar,
  ExternalLink,
  Hash,
  Heart,
  Filter,
  X,
  Search,
} from "lucide-react";
import { useAppContext } from "../../components/contexts/AppContext";
import { NewsArticle } from "../../components/types";

export const FeedScreen: React.FC = () => {
  const {
    articles,
    wishlist,
    filters,
    summaries,
    setScreen,
    selectArticle,
    loadMoreArticles,
    refreshFeed,
    regenerateSummary,
    toggleWishlist,
    setFilter,
    clearFilters,
    getFilteredArticles,
    isLoading,
    isRefreshing,
    hasMorePages,
    currentPage,
    totalPages,
  } = useAppContext();

  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);

  const handleArticleClick = (article: NewsArticle) => {
    selectArticle(article);
    setScreen("article");
  };

  const handleRegenerateSummary = async (
    articleId: string,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    setRegeneratingId(articleId);
    await regenerateSummary(articleId);
    setRegeneratingId(null);
  };

  const handleToggleWishlist = (articleId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(articleId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (window.scrollY === 0) {
      setIsPulling(true);
    }
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (isPulling && window.scrollY === 0) {
        const touch = e.touches[0];
        const distance = Math.max(0, touch.clientY - 100);
        setPullDistance(Math.min(distance, 120));
      }
    },
    [isPulling]
  );

  const handleTouchEnd = useCallback(() => {
    if (isPulling && pullDistance > 80) {
      refreshFeed();
    }
    setIsPulling(false);
    setPullDistance(0);
  }, [isPulling, pullDistance, refreshFeed]);

  // Get articles to display based on filters and wishlist toggle
  const getDisplayArticles = () => {
    let displayArticles = getFilteredArticles();

    if (showWishlistOnly) {
      displayArticles = displayArticles.filter((article) =>
        wishlist.includes(article.id)
      );
    }

    return displayArticles;
  };

  const displayArticles = getDisplayArticles();
  const hasActiveFilters =
    filters.category || filters.source || filters.dateRange !== "all";
  const uniqueCategories = [...new Set(articles.map((a) => a.category))];
  const uniqueSources = [...new Set(articles.map((a) => a.source))];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setScreen("load")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Health News Feed
              </h1>
              <p className="text-sm text-gray-500">
                {displayArticles.length} articles • Page {currentPage} of{" "}
                {totalPages}
                {showWishlistOnly && ` • Wishlist (${wishlist.length})`}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowWishlistOnly(!showWishlistOnly)}
              className={`p-2 rounded-lg transition-colors ${
                showWishlistOnly
                  ? "bg-red-100 text-red-600"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
              title={
                showWishlistOnly ? "Show all articles" : "Show wishlist only"
              }
            >
              <Heart
                className={`w-5 h-5 ${showWishlistOnly ? "fill-current" : ""}`}
              />
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-lg transition-colors ${
                showFilters || hasActiveFilters
                  ? "bg-blue-100 text-blue-600"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
              title="Toggle filters"
            >
              <Filter className="w-5 h-5" />
            </button>
            <button
              onClick={refreshFeed}
              disabled={isRefreshing}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-5 h-5 text-gray-600 ${isRefreshing ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Pull to refresh indicator */}
        {pullDistance > 0 && (
          <div className="flex justify-center py-2">
            <div
              className="text-sm text-blue-600 transition-opacity"
              style={{ opacity: pullDistance / 80 }}
            >
              {pullDistance > 80 ? "Release to refresh" : "Pull to refresh"}
            </div>
          </div>
        )}
      </div>

      {/* Articles */}
      <div className="p-4 space-y-4">
        {displayArticles.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              {showWishlistOnly
                ? "No articles in wishlist"
                : "No articles found"}
            </h3>
            <p className="text-gray-500 mb-4">
              {showWishlistOnly
                ? "Start adding articles to your wishlist by clicking the heart icon"
                : hasActiveFilters
                  ? "Try adjusting your filters or clear them to see more articles"
                  : "No articles match your current criteria"}
            </p>
            {(hasActiveFilters || showWishlistOnly) && (
              <button
                onClick={() => {
                  clearFilters();
                  setShowWishlistOnly(false);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Show All Articles
              </button>
            )}
          </div>
        ) : (
          displayArticles.map((article) => {
            const summary = summaries[article.id];
            const isRegenerating = regeneratingId === article.id;
            const isInWishlist = wishlist.includes(article.id);

            return (
              <div
                key={article.id}
                onClick={() => handleArticleClick(article)}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer group"
              >
                {/* Article image */}
                {article.imageUrl && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-6">
                  {/* Article header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          <Hash className="w-3 h-3 mr-1" />
                          {article.category}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {formatDate(article.publishedAt)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-gray-600 flex items-center">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        {article.source}
                      </p>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={(e) => handleToggleWishlist(article.id, e)}
                        className={`p-2 rounded-lg transition-colors ${
                          isInWishlist
                            ? "bg-red-100 text-red-600 hover:bg-red-200"
                            : "hover:bg-gray-100 text-gray-400 hover:text-red-500"
                        }`}
                        title={
                          isInWishlist
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                      >
                        <Heart
                          className={`w-4 h-4 ${isInWishlist ? "fill-current" : ""}`}
                        />
                      </button>
                      <button
                        onClick={(e) => handleRegenerateSummary(article.id, e)}
                        disabled={isRegenerating}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors group-hover:bg-gray-50 disabled:opacity-50"
                        title="Regenerate summary"
                      >
                        {isRegenerating ? (
                          <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                        ) : (
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* AI Summary */}
                  {summary && (
                    <div className="space-y-4">
                      {/* TL;DR */}
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="text-sm font-bold text-blue-800 mb-2 uppercase tracking-wide">
                          TL;DR
                        </h4>
                        <div className="space-y-1">
                          {summary.tldr.map((point, index) => (
                            <p key={index} className="text-sm text-blue-700">
                              • {point}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Key Takeaways */}
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <h4 className="text-sm font-bold text-green-800 mb-2 uppercase tracking-wide">
                          Key Takeaways
                        </h4>
                        <div className="space-y-1">
                          {summary.keyTakeaways.map((takeaway, index) => (
                            <p key={index} className="text-sm text-green-700">
                              {index + 1}. {takeaway}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Read more indicator */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Tap to read full article</span>
                      <ArrowLeft className="w-4 h-4 rotate-180" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}

        {/* Load more button */}
        {hasMorePages && (
          <div className="flex justify-center pt-4">
            <button
              onClick={loadMoreArticles}
              disabled={isLoading}
              className="bg-white hover:bg-gray-50 text-gray-700 font-medium px-6 py-3 rounded-lg border border-gray-300 transition-colors disabled:opacity-50 flex items-center space-x-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <span>Load More Articles</span>
              )}
            </button>
          </div>
        )}

        {/* End of feed message */}
        {!hasMorePages && articles.length > 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">You've reached the end of the feed</p>
            <button
              onClick={refreshFeed}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium mt-2 transition-colors"
            >
              Refresh for new articles
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
