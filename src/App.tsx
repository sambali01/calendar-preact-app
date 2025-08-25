import { useState } from "preact/hooks";
import { Header } from "./components/layout/Header";
import { Main } from "./components/layout/Main";
import { Footer } from "./components/layout/Footer";
import "./App.less";

/**
 * Az alkalmazás fő komponense.
 * 
 * Ez a komponens tartalmazza a teljes alkalmazás felépítését,
 * beleértve a fejlécet, a fő tartalmat és a láblécet.
 */
export function App() {
  const [currentView, setCurrentView] = useState("agenda"); // Az aktuális nézet állapota

  return (
    <body>
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <Main currentView={currentView} />
      <Footer />
    </body>
  );
};
