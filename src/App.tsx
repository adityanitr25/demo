import React from "react";
import { AppProvider, useAppContext } from "./components/contexts/AppContext";
import { LoadScreen } from "./components/screens/LoadScreen";
import { SummarizeScreen } from "./components/screens/SummarizeScreen";
import { FeedScreen } from "./components/screens/FeedScreen";
import { ArticleScreen } from "./components/screens/ArticleScreen";

const AppContent: React.FC = () => {
  const { currentScreen } = useAppContext();

  const renderScreen = () => {
    switch (currentScreen) {
      case "load":
        return <LoadScreen />;
      case "summarize":
        return <SummarizeScreen />;
      case "feed":
        return <FeedScreen />;
      case "article":
        return <ArticleScreen />;
      default:
        return <LoadScreen />;
    }
  };

  return <div className="font-sans antialiased">{renderScreen()}</div>;
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
