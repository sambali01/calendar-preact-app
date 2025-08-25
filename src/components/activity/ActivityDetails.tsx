import { Activity } from "../../types/Activity";
import { deleteActivityFromLocalStorage, saveActivityToLocalStorage } from "../../utils/useLocalStorage";
import { IconContext } from "react-icons";
import { FaArrowLeft, FaClock, FaMapMarkerAlt, FaStickyNote, FaEdit, FaTrash } from "react-icons/fa";
import "./ActivityDetails.less";

/**
 * Az ActivityDetails egy adott tevékenység részleteit jeleníti meg.
 * 
 * @param activity - A megjelenítendő tevékenység.
 * @param onBack - Callback függvény a visszalépéshez.
 * @param onEdit - Callback függvény a szerkesztési nézet megnyitásához.
 */
export function ActivityDetails({
    activity,
    onBack,
    onEdit,
}: {
    activity: Activity;
    onBack: () => void;
    onEdit: () => void;
}) {
    const { title, startTime, endTime, description, location } = activity;

    /**
     * Tevékenység törlése a localstorage-ból.
     */
    const handleDelete = () => {
        deleteActivityFromLocalStorage(activity);

        // Navigáció vissza a heti nézetre
        onBack();
    };

    /**
     * Google Maps megnyitása az aktuális helyszínnel.
     */
    const openMap = () => {
        const googleMapsURL = `https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed&hl=hu`;
        window.open(googleMapsURL, "_blank", "width=800,height=600");
    };

    return (
        <div className="activity-details">
            <div className="activity-details-header">
                <button className="back-button" onClick={onBack}>
                    <IconContext.Provider value={{ className: "icon" }}>
                        <FaArrowLeft />
                    </IconContext.Provider>
                </button>
                <h1 className="activity-title">{title}</h1>
                <div className="action-buttons">
                    <button className="edit-button" onClick={onEdit}>
                        <IconContext.Provider value={{ className: "icon" }}>
                            <FaEdit />
                        </IconContext.Provider>
                    </button>
                    <button className="delete-button" onClick={handleDelete}>
                        <IconContext.Provider value={{ className: "icon" }}>
                            <FaTrash />
                        </IconContext.Provider>
                    </button>
                </div>
            </div>

            <div className="activity-info">
                <div className="activity-time">
                    <IconContext.Provider value={{ className: "icon" }}>
                        <FaClock />
                    </IconContext.Provider>
                    <span>
                        {new Date(startTime).toLocaleString("en-EN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            weekday: "long",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}{" "}
                        -{" "}
                        {new Date(endTime).toLocaleString("en-EN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            weekday: "long",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </span>
                </div>

                {description && (
                    <div className="activity-description">
                        <IconContext.Provider value={{ className: "icon" }}>
                            <FaStickyNote />
                        </IconContext.Provider>
                        <span>{description}</span>
                    </div>
                )}

                {location && (
                    <div className="activity-location">
                        <IconContext.Provider value={{ className: "icon" }}>
                            <FaMapMarkerAlt />
                        </IconContext.Provider>
                        <span>{location}</span>
                        <button onClick={openMap}>See on Google Maps</button>
                    </div>
                )}
            </div>
        </div>
    );
}
