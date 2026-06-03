import { useState, useEffect } from "react";
import { SplashScreen } from "./components/splash-screen";
import { MapScreen } from "./components/map-screen";
import { DiscoverScreen } from "./components/discover-screen";
import { SavedScreen } from "./components/saved-screen";
import { ProfileScreen } from "./components/profile-screen";
import { AccessibilityScreen } from "./components/accessibility-screen";
import { BottomNav } from "./components/bottom-nav";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeScreen, setActiveScreen] = useState("map");

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  const renderScreen = () => {
    switch (activeScreen) {
      case "map":
        return <MapScreen />;
      case "discover":
        return <DiscoverScreen />;
      case "saved":
        return <SavedScreen />;
      case "profile":
        return <ProfileScreen />;
      case "accessibility":
        return <AccessibilityScreen />;
      default:
        return <MapScreen />;
    }
  };

  return (
    <div className="size-full bg-background flex items-center justify-center">
      <div className="w-full max-w-md h-full relative bg-background shadow-2xl overflow-hidden">
        {renderScreen()}
        <BottomNav active={activeScreen} onNavigate={setActiveScreen} />
      </div>
    </div>
  );
}