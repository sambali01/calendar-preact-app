import { Activity } from "../../types/Activity";
import { AgendaView } from "../calendar/views/AgendaView";
import { SeasonalView } from "../calendar/views/SeasonalView";
import { WeeklyView } from "../calendar/views/WeeklyView";
import "./CalendarHolder.less";


/**
 * A naptár megjelenítéséért felelős tartókomponens.
 * 
 * Ez a komponens a `currentView` alapján választja ki, hogy melyik nézetet jelenítse meg.
 * 
 * @param currentView - Az aktuálisan kiválasztott naptár nézet.
 * @param onActivityClick - Callback függvény, amely egy tevékenységre való kattintáskor hívódik meg.
 */
export function CalendarHolder({
    currentView,
    onActivityClick,
}: {
    currentView: string;
    onActivityClick: (activity: Activity) => void;
}) {
    return (
        <div className="calendar-holder">
            {currentView === "weekly" && <WeeklyView onActivityClick={onActivityClick} />}
            {currentView === "seasonal" && <SeasonalView />}
            {currentView === "agenda" && <AgendaView onActivityClick={onActivityClick} />}
        </div>
    );
}
