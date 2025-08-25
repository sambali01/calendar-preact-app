import { Activity } from "../types/Activity";

/**
 * A localStorage kezeléséhez használható segédfüggvények.
 * - Az adatok JSON formátumban kerülnek tárolásra.
 */

/**
 * A localStorage-ban tárolt összes tevékenységet visszaadja.
 * @returns {Activity[]} A helyi tárolóból betöltött tevékenységek tömbje.
 */
export function getActivitiesFromLocalStorage(): Activity[] {
    return JSON.parse(localStorage.getItem("activities") || "[]");
}

/**
 * Új tevékenységet ment a localStorage-ba.
 * @param {Activity} activity - A mentendő tevékenység.
 */
export function saveActivityToLocalStorage(activity: Activity) {
    const activities: Activity[] = JSON.parse(localStorage.getItem("activities") || "[]");
    activities.push(activity);
    localStorage.setItem("activities", JSON.stringify(activities));
}

/**
 * Egy meglévő tevékenységet frissít a localStorage-ban.
 * @param {Activity} activityToEdit - Az eredeti, szerkesztendő tevékenység.
 * @param {Activity} newActivity - Az új, frissített tevékenység.
 */
export function updateActivityInLocalStorage(activityToEdit: Activity, newActivity: Activity){
    const activities = JSON.parse(localStorage.getItem("activities") || "[]");
    const updatedActivities = activities.map((storedActivity: Activity) =>
        storedActivity.id === activityToEdit.id ? newActivity : storedActivity
    );
    localStorage.setItem("activities", JSON.stringify(updatedActivities));
}

/**
 * Egy tevékenységet töröl a localStorage-ból.
 * @param {Activity} activity - A törlendő tevékenység.
 */
export function deleteActivityFromLocalStorage(activity: Activity) {
    const activities = JSON.parse(localStorage.getItem("activities") || "[]");
    const updatedActivities = activities.filter(
        (storedActivity: Activity) => storedActivity.id !== activity.id
    );
    localStorage.setItem("activities", JSON.stringify(updatedActivities));
}