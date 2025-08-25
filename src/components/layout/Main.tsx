import { useState } from "preact/hooks";
import { CalendarHolder } from "./CalendarHolder";
import { ActivityForm } from "../activity/ActivityForm";
import { ActivityDetails } from "../activity/ActivityDetails";
import { ActionBar } from "./ActionBar";
import "./Main.less";

/**
 * Az alkalmazás fő tartalmát megjelenítő komponens.
 * 
 * Ez a komponens kezeli az tevékenységek kiválasztását, megtekintését,
 * szerkesztését és az új aktivitások hozzáadását.
 * 
 * @param currentView - Az aktuálisan megjelenítendő nézet (pl. heti nézet).
 */
export function Main({ currentView }: { currentView: string; }) {
    const [isFormVisible, setFormVisible] = useState(false); // A tevékenység űrlapjának megjelenítése
    const [selectedActivity, setSelectedActivity] = useState(null); // Az aktuálisan kiválasztott tevékenység

    /**
     * Kezeli, amikor egy tevékenységre kattintanak.
     * 
     * @param activity - A kiválasztott tevékenység adatai.
     */
    const handleActivityClick = (activity) => {
        setSelectedActivity(activity);
    };

    /**
     * Kezeli, amikor a felhasználó szerkeszteni szeretne egy tevékenységet.
     */
    const handleEditActivity = () => {
        setFormVisible(true);
    };

    /**
     * Kezeli, amikor a felhasználó visszatér a naptár nézethez.
     */
    const handleBackToCalendar = () => {
        setSelectedActivity(null);
        setFormVisible(false);
    };

    return (
        <section className="main-container">
            {isFormVisible ? (
                <ActivityForm
                    onClose={() => setFormVisible(false)}
                    activityToEdit={selectedActivity}
                    onUpdate={(updatedActivity) => setSelectedActivity(updatedActivity)}
                />
            ) : selectedActivity ? (
                <ActivityDetails
                    activity={selectedActivity}
                    onBack={handleBackToCalendar}
                    onEdit={handleEditActivity}
                />
            ) : (
                <>
                    <ActionBar onNewActivityClicked={() => setFormVisible(true)} />
                    <CalendarHolder currentView={currentView} onActivityClick={handleActivityClick} />
                </>
            )}
        </section>
    );
}
