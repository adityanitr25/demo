import React, { useEffect, useState } from "react";
import { Brain, Loader2, CheckCircle, Clock, Sparkles } from "lucide-react";
import { useAppContext } from "../../components/contexts/AppContext";

export const SummarizeScreen: React.FC = () => {
  const {
    articles,
    summaries,
    summarizeArticles,
    setScreen,
    isLoading,
    error,
  } = useAppContext();

  const [processedCount, setProcessedCount] = useState(0);

  useEffect(() => {
    const summarizedIds = Object.keys(summaries);
    setProcessedCount(summarizedIds.length);

    if (summarizedIds.length === 0 && !isLoading && !error) {
      summarizeArticles();
    }

    if (summarizedIds.length === articles.length && summarizedIds.length > 0) {
      const timer = setTimeout(() => {
        setScreen("feed");
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [
    summaries,
    articles.length,
    summarizeArticles,
    setScreen,
    isLoading,
    error,
  ]);

  const handleRetry = () => {
    summarizeArticles();
  };

  const isComplete = processedCount === articles.length && processedCount > 0;
  const progress =
    articles.length > 0 ? (processedCount / articles.length) * 100 : 0;

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Brain className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Summarization Failed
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
      <div className="text-center max-w-lg">
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto relative overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 transition-transform duration-1000 ease-out"
              style={{
                transform: `translateX(-${100 - progress}%)`,
                opacity: 0.1,
              }}
            />
            {isComplete ? (
              <CheckCircle className="w-12 h-12 text-green-600" />
            ) : (
              <Brain className="w-12 h-12 text-blue-600" />
            )}
          </div>
          {(isLoading || !isComplete) && (
            <div className="absolute -bottom-2 -right-2">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-white animate-spin" />
              </div>
            </div>
          )}
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-3">AI Processing</h1>
        <p className="text-gray-600 mb-8">
          {isComplete
            ? "All articles summarized successfully!"
            : isLoading
              ? "Generating summaries and key takeaways..."
              : "Preparing AI analysis..."}
        </p>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Progress</span>
            <span>
              {processedCount}/{articles.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Article processing status */}
        <div className="space-y-3 text-left">
          {articles.map((article, index) => {
            const isSummarized = summaries[article.id];
            const isProcessing = !isSummarized && index === processedCount;

            return (
              <div
                key={article.id}
                className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  {isSummarized ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : isProcessing ? (
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  ) : (
                    <Clock className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {article.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {isSummarized
                      ? "Summarized"
                      : isProcessing
                        ? "Processing..."
                        : "Waiting"}
                  </p>
                </div>
                {isSummarized && (
                  <Sparkles className="w-4 h-4 text-blue-600 opacity-60" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
