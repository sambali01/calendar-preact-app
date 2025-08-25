import { useState, useEffect } from "preact/hooks";
import { getActivitiesFromLocalStorage } from "../../../utils/useLocalStorage";
import { AgendaActivityCard } from "../../activity/AgendaActivityCard";
import { Activity } from "../../../types/Activity";
import "./AgendaView.less";

/**
 * Az AgendaView egy olyan nézetet jelenít meg, amely az összes tevékenységet listázza időrendi sorrendben.
 * 
 * @param onActivityClick - Callback függvény, amelyet egy tevékenységre kattintáskor hív meg.
 */
export function AgendaView({ onActivityClick }: { onActivityClick: (activity: Activity) => void }) {

    const [activities, setActivities] = useState<Activity[]>([]); // Tevékenységek állapota

    /**
     * Tevékenységek betöltése a localStorage-ból és időrendi sorrendbe állítása.
     */
    const loadActivities = () => {
        const storedActivities = getActivitiesFromLocalStorage();

        // Rendezés kezdési idő szerint
        const sortedActivities = storedActivities.sort(
            (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
        );
        setActivities(sortedActivities);
    };

    // Alkalmazásindításkor és localStorage változásakor frissítjük a tevékenységeket
    useEffect(() => {
        loadActivities();
        
        window.addEventListener("storage", loadActivities);

        return () => {
            window.removeEventListener("storage", loadActivities);
        };
    }, []);

    return (
        <div className="agenda-view">
            <div className="agenda-list">
                {activities.length > 0 ? (
                    activities.map((activity) => (
                        <AgendaActivityCard
                            key={activity.id}
                            activity={activity}
                            onClick={() => onActivityClick(activity)}
                        />
                    ))
                ) : (
                    <p className="no-activities">No activities available.</p>
                )}
            </div>
        </div>
    );
}
