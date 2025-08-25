import "./CalendarNavigation.less";

/**
 * A naptár nézetei közötti navigációt biztosító komponens.
 * 
 * @param currentView - Az aktuálisan kiválasztott nézet.
 * @param setCurrentView - Callback függvény, amely az aktuális nézet beállításáért felelős.
 */
export function CalendarNavigation({ currentView, setCurrentView, }: { currentView: string; setCurrentView: (view: string) => void; }) {
    const views = ["weekly", "seasonal", "agenda"];

    return (
        <nav className="calendar-navigation">
            {views.map((view) => (
                <span
                    key={view}
                    className={`nav-item ${currentView === view ? "active" : ""}`}
                    onClick={() => setCurrentView(view)}
                >
                    {view === "weekly"
                        ? "Weekly"
                        : view === "seasonal"
                            ? "Seasonal"
                            : "Agenda"}
                </span>
            ))}
        </nav>
    );
}
