import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  RefreshCw,
  Loader2,
  Calendar,
  ExternalLink,
  Hash,
  Sparkles,
  Heart,
} from "lucide-react";
import { useAppContext } from "../../components/contexts/AppContext";
import { aiService } from "../../components/services/aiService";

export const ArticleScreen: React.FC = () => {
  const {
    selectedArticle,
    summaries,
    wishlist,
    setScreen,
    toggleWishlist,
    regenerateSimplification,
  } = useAppContext();

  const [isGeneratingSimplification, setIsGeneratingSimplification] =
    useState(false);

  useEffect(() => {
    const generateSimplification = async () => {
      if (
        !selectedArticle ||
        summaries[selectedArticle.id]?.simplifiedContent
      ) {
        return;
      }

      setIsGeneratingSimplification(true);
      try {
        const simplified = await aiService.simplifyArticle(selectedArticle);
        // Update context with simplified content
        regenerateSimplification(selectedArticle.id);
      } catch (error) {
        console.error("Failed to generate simplification:", error);
      } finally {
        setIsGeneratingSimplification(false);
      }
    };

    generateSimplification();
  }, [selectedArticle, summaries, regenerateSimplification]);

  const handleRegenerate = async () => {
    if (!selectedArticle) return;

    setIsGeneratingSimplification(true);
    await regenerateSimplification(selectedArticle.id);
    setIsGeneratingSimplification(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!selectedArticle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No article selected</p>
          <button
            onClick={() => setScreen("feed")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );
  }

  const summary = summaries[selectedArticle.id];
  const simplifiedContent = summary?.simplifiedContent;
  const isInWishlist = wishlist.includes(selectedArticle.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => setScreen("feed")}
            className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
            <span className="text-gray-600 font-medium">Back to Feed</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => toggleWishlist(selectedArticle.id)}
              className={`p-2 rounded-lg transition-colors ${
                isInWishlist
                  ? "bg-red-100 text-red-600 hover:bg-red-200"
                  : "hover:bg-gray-100 text-gray-400 hover:text-red-500"
              }`}
              title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart
                className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`}
              />
            </button>
            <button
              onClick={handleRegenerate}
              disabled={isGeneratingSimplification}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
              title="Regenerate simplification"
            >
              <RefreshCw
                className={`w-5 h-5 text-gray-600 ${isGeneratingSimplification ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Article header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {selectedArticle.imageUrl && (
            <div className="h-64 md:h-80 overflow-hidden">
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                <Hash className="w-4 h-4 mr-1" />
                {selectedArticle.category}
              </span>
              <span className="text-sm text-gray-600 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {formatDate(selectedArticle.publishedAt)}
              </span>
              <span className="text-sm text-gray-600 flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                {selectedArticle.source}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              {selectedArticle.title}
            </h1>
          </div>
        </div>

        {/* AI Summary (if available) */}
        {summary && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">AI Summary</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* TL;DR */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-sm font-bold text-blue-800 mb-3 uppercase tracking-wide">
                  TL;DR
                </h3>
                <div className="space-y-2">
                  {summary.tldr.map((point, index) => (
                    <p
                      key={index}
                      className="text-sm text-blue-700 leading-relaxed"
                    >
                      • {point}
                    </p>
                  ))}
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h3 className="text-sm font-bold text-green-800 mb-3 uppercase tracking-wide">
                  Key Takeaways
                </h3>
                <div className="space-y-2">
                  {summary.keyTakeaways.map((takeaway, index) => (
                    <p
                      key={index}
                      className="text-sm text-green-700 leading-relaxed"
                    >
                      {index + 1}. {takeaway}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI Simplified Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-bold text-gray-900">
                Simplified & Friendly Version
              </h2>
            </div>
            {isGeneratingSimplification && (
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </div>
            )}
          </div>

          <div className="prose max-w-none">
            {simplifiedContent ? (
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {simplifiedContent}
              </div>
            ) : isGeneratingSimplification ? (
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
              </div>
            ) : (
              <div className="text-gray-500 italic">
                AI simplification will be generated automatically...
              </div>
            )}
          </div>
        </div>

        {/* Original Article Content (collapsed by default) */}
        <details className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <summary className="cursor-pointer font-bold text-gray-900 mb-4 hover:text-blue-600 transition-colors">
            View Original Article Content
          </summary>
          <div className="prose max-w-none text-gray-700 leading-relaxed pt-4 border-t border-gray-200">
            {selectedArticle.content}
          </div>
        </details>
      </div>
    </div>
  );
};
