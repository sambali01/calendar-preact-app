import { IconContext } from "react-icons";
import { FaEdit, FaTrash, FaClock, FaMapMarkerAlt, FaStickyNote } from "react-icons/fa";
import { deleteActivityFromLocalStorage } from "../../utils/useLocalStorage";
import { Activity } from "../../types/Activity";
import "./AgendaActivityCard.less";

/**
 * Az AgendaActivityCard egy tevékenység részleteit jeleníti meg egy kártyán belül.
 * 
 * @param activity - A tevékenység, amelyet meg kell jeleníteni.
 * @param onClick - Callback függvény, amelyet a kártyára kattintáskor hív meg.
 */
export function AgendaActivityCard({ activity, onClick, }: { activity: Activity, onClick: () => void }) {
    return (
        <div className="agenda-activity-card" onClick={onClick}>
            <div className="card-header">
                <h3 className="activity-title">{activity.title}</h3>
            </div>
            <div className="card-body">
                <div className="activity-time">
                    <IconContext.Provider value={{ className: "agenda-icon" }}>
                        <FaClock />
                    </IconContext.Provider>
                    <span>
                        {new Date(activity.startTime).toLocaleString("en-EN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            weekday: "long",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}{" "}
                        -{" "}
                        {new Date(activity.endTime).toLocaleString("en-EN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            weekday: "long",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </span>
                </div>
                {activity.location && (
                    <div className="activity-location">
                        <IconContext.Provider value={{ className: "agenda-icon" }}>
                            <FaMapMarkerAlt />
                        </IconContext.Provider>
                        <span>{activity.location}</span>
                    </div>
                )}
                {activity.description && (
                    <div className="activity-description">
                        <IconContext.Provider value={{ className: "agenda-icon" }}>
                            <FaStickyNote />
                        </IconContext.Provider>
                        <p>{activity.description}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
