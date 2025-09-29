import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { AppState, Screen, NewsArticle, ArticleSummary } from "../types";
import {
  mockHealthNews,
  getArticlesBatch,
  getTotalPages,
} from "../data/mockNews";

interface AppContextType extends AppState {
  setScreen: (screen: Screen) => void;
  loadArticles: () => Promise<void>;
  summarizeArticles: () => Promise<void>;
  selectArticle: (article: NewsArticle) => void;
  loadMoreArticles: () => Promise<void>;
  refreshFeed: () => Promise<void>;
  regenerateSummary: (articleId: string) => Promise<void>;
  regenerateSimplification: (articleId: string) => Promise<void>;
  toggleWishlist: (articleId: string) => void;
  setFilter: (filterType: keyof AppState["filters"], value: string) => void;
  clearFilters: () => void;
  getFilteredArticles: () => NewsArticle[];
  totalPages: number;
  hasMorePages: boolean;
}

type Action =
  | { type: "SET_SCREEN"; payload: Screen }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_REFRESHING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "LOAD_ARTICLES_SUCCESS"; payload: NewsArticle[] }
  | { type: "APPEND_ARTICLES"; payload: NewsArticle[] }
  | {
      type: "ADD_SUMMARY";
      payload: { articleId: string; summary: ArticleSummary };
    }
  | { type: "SELECT_ARTICLE"; payload: NewsArticle | null }
  | { type: "SET_CURRENT_PAGE"; payload: number }
  | {
      type: "UPDATE_SIMPLIFIED_CONTENT";
      payload: { articleId: string; content: string };
    }
  | { type: "TOGGLE_WISHLIST"; payload: string }
  | {
      type: "SET_FILTER";
      payload: { filterType: keyof AppState["filters"]; value: string };
    }
  | { type: "CLEAR_FILTERS" };

const initialState: AppState = {
  currentScreen: "load",
  articles: [],
  summaries: {},
  selectedArticle: null,
  wishlist: [],
  filters: {
    category: "",
    source: "",
    dateRange: "all",
  },
  currentPage: 1,
  isLoading: false,
  isRefreshing: false,
  error: null,
};

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case "SET_SCREEN":
      return { ...state, currentScreen: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_REFRESHING":
      return { ...state, isRefreshing: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "LOAD_ARTICLES_SUCCESS":
      return {
        ...state,
        articles: action.payload,
        isLoading: false,
        error: null,
      };
    case "APPEND_ARTICLES":
      return {
        ...state,
        articles: [...state.articles, ...action.payload],
        isLoading: false,
        error: null,
      };
    case "ADD_SUMMARY":
      return {
        ...state,
        summaries: {
          ...state.summaries,
          [action.payload.articleId]: action.payload.summary,
        },
      };
    case "SELECT_ARTICLE":
      return { ...state, selectedArticle: action.payload };
    case "SET_CURRENT_PAGE":
      return { ...state, currentPage: action.payload };
    case "UPDATE_SIMPLIFIED_CONTENT":
      return {
        ...state,
        summaries: {
          ...state.summaries,
          [action.payload.articleId]: {
            ...state.summaries[action.payload.articleId],
            simplifiedContent: action.payload.content,
          },
        },
      };
    case "TOGGLE_WISHLIST":
      const isInWishlist = state.wishlist.includes(action.payload);
      return {
        ...state,
        wishlist: isInWishlist
          ? state.wishlist.filter((id) => id !== action.payload)
          : [...state.wishlist, action.payload],
      };
    case "SET_FILTER":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.filterType]: action.payload.value,
        },
      };
    case "CLEAR_FILTERS":
      return {
        ...state,
        filters: {
          category: "",
          source: "",
          dateRange: "all",
        },
      };
    default:
      return state;
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const setScreen = (screen: Screen) => {
    dispatch({ type: "SET_SCREEN", payload: screen });
  };

  const loadArticles = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      // Simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const articles = getArticlesBatch(1);
      dispatch({ type: "LOAD_ARTICLES_SUCCESS", payload: articles });
      dispatch({ type: "SET_CURRENT_PAGE", payload: 1 });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to load articles" });
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const summarizeArticles = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      // Import AI service dynamically to avoid circular dependency
      const { aiService } = await import("../services/aiService");

      for (const article of state.articles) {
        const summary = await aiService.summarizeArticle(article);
        dispatch({
          type: "ADD_SUMMARY",
          payload: { articleId: article.id, summary },
        });
      }
      dispatch({ type: "SET_LOADING", payload: false });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to summarize articles" });
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const selectArticle = (article: NewsArticle) => {
    dispatch({ type: "SELECT_ARTICLE", payload: article });
  };

  const loadMoreArticles = async () => {
    if (state.currentPage >= getTotalPages()) return;

    dispatch({ type: "SET_LOADING", payload: true });

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const nextPage = state.currentPage + 1;
      const newArticles = getArticlesBatch(nextPage);

      dispatch({ type: "APPEND_ARTICLES", payload: newArticles });
      dispatch({ type: "SET_CURRENT_PAGE", payload: nextPage });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to load more articles" });
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const refreshFeed = async () => {
    dispatch({ type: "SET_REFRESHING", payload: true });

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const articles = getArticlesBatch(1);
      dispatch({ type: "LOAD_ARTICLES_SUCCESS", payload: articles });
      dispatch({ type: "SET_CURRENT_PAGE", payload: 1 });
      dispatch({ type: "SET_REFRESHING", payload: false });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to refresh articles" });
      dispatch({ type: "SET_REFRESHING", payload: false });
    }
  };

  const regenerateSummary = async (articleId: string) => {
    const article = state.articles.find((a) => a.id === articleId);
    if (!article) return;

    try {
      const { aiService } = await import("../services/aiService");
      const summary = await aiService.summarizeArticle(article);
      dispatch({
        type: "ADD_SUMMARY",
        payload: { articleId, summary },
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to regenerate summary" });
    }
  };

  const regenerateSimplification = async (articleId: string) => {
    const article = state.articles.find((a) => a.id === articleId);
    if (!article) return;

    try {
      const { aiService } = await import("../services/aiService");
      const simplifiedContent = await aiService.simplifyArticle(article);
      dispatch({
        type: "UPDATE_SIMPLIFIED_CONTENT",
        payload: { articleId, content: simplifiedContent },
      });
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        payload: "Failed to regenerate simplification",
      });
    }
  };

  const toggleWishlist = (articleId: string) => {
    dispatch({ type: "TOGGLE_WISHLIST", payload: articleId });
  };

  const setFilter = (filterType: keyof AppState["filters"], value: string) => {
    dispatch({ type: "SET_FILTER", payload: { filterType, value } });
  };

  const clearFilters = () => {
    dispatch({ type: "CLEAR_FILTERS" });
  };

  const getFilteredArticles = (): NewsArticle[] => {
    let filtered = [...state.articles];

    // Filter by category
    if (state.filters.category) {
      filtered = filtered.filter((article) =>
        article.category
          .toLowerCase()
          .includes(state.filters.category.toLowerCase())
      );
    }

    // Filter by source
    if (state.filters.source) {
      filtered = filtered.filter((article) =>
        article.source
          .toLowerCase()
          .includes(state.filters.source.toLowerCase())
      );
    }

    // Filter by date range
    if (state.filters.dateRange !== "all") {
      const now = new Date();
      const filterDate = new Date();

      switch (state.filters.dateRange) {
        case "today":
          filterDate.setHours(0, 0, 0, 0);
          break;
        case "week":
          filterDate.setDate(now.getDate() - 7);
          break;
        case "month":
          filterDate.setMonth(now.getMonth() - 1);
          break;
      }

      filtered = filtered.filter(
        (article) => new Date(article.publishedAt) >= filterDate
      );
    }

    return filtered;
  };

  const totalPages = getTotalPages();
  const hasMorePages = state.currentPage < totalPages;

  return (
    <AppContext.Provider
      value={{
        ...state,
        setScreen,
        loadArticles,
        summarizeArticles,
        selectArticle,
        loadMoreArticles,
        refreshFeed,
        regenerateSummary,
        regenerateSimplification,
        toggleWishlist,
        setFilter,
        clearFilters,
        getFilteredArticles,
        totalPages,
        hasMorePages,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
