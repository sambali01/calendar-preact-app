import { IconContext } from "react-icons";
import { FaCalendarAlt } from "react-icons/fa";
import { CalendarNavigation } from "../calendar/CalendarNavigation";
import "./Header.less";

/**
 * Az alkalmazás navigációs sávja.
 * 
 * @param currentView - Az aktuálisan kiválasztott nézet (pl. heti nézet, napi nézet).
 * @param setCurrentView - Függvény az aktuális nézet beállításához.
 */
export function Header({ currentView, setCurrentView }: { currentView: string; setCurrentView: (view: string) => void }) {
  return (
    <header className="app-header">
      <div className="header-content">
        <IconContext.Provider value={{ className: "header-icon" }}>
          <FaCalendarAlt />
        </IconContext.Provider>
        <h1>Calendar</h1>
      </div>
      <CalendarNavigation currentView={currentView} setCurrentView={setCurrentView} />
    </header>
  );
}
