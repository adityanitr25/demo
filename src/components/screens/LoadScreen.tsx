import React, { useEffect } from "react";
import { Loader2, Newspaper, Rss } from "lucide-react";
import { useAppContext } from "../../components/contexts/AppContext";

export const LoadScreen: React.FC = () => {
  const { loadArticles, setScreen, isLoading, articles, error } =
    useAppContext();

  useEffect(() => {
    if (articles.length === 0 && !isLoading && !error) {
      loadArticles();
    }
  }, [articles.length, isLoading, error, loadArticles]);

  useEffect(() => {
    if (articles.length > 0 && !isLoading) {
      const timer = setTimeout(() => {
        setScreen("summarize");
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [articles.length, isLoading, setScreen]);

  const handleRetry = () => {
    loadArticles();
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Newspaper className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Loading Failed
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleRetry}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="relative mb-8">
          <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto">
            <Rss className="w-10 h-10 text-blue-600" />
          </div>
          {isLoading && (
            <div className="absolute -bottom-2 -right-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-white animate-spin" />
              </div>
            </div>
          )}
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Health News Curator
        </h1>
        <p className="text-gray-600 mb-8">
          {isLoading
            ? "Loading the latest health articles..."
            : articles.length > 0
              ? "Articles loaded successfully!"
              : "Preparing your personalized health news feed"}
        </p>

        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center justify-center space-x-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isLoading ? "bg-blue-600 animate-pulse" : "bg-green-500"
              }`}
            />
            <span>Fetching articles</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <div
              className={`w-2 h-2 rounded-full ${
                articles.length > 0 ? "bg-green-500" : "bg-gray-300"
              }`}
            />
            <span>Preparing for AI processing</span>
          </div>
        </div>
      </div>
    </div>
  );
};
