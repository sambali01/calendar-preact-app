import { useState } from "preact/hooks";
import { saveActivityToLocalStorage, updateActivityInLocalStorage } from "../../utils/useLocalStorage";
import { LocationPicker } from "./LocationPicker";
import { Activity } from "../../types/Activity";
import { IconContext } from "react-icons";
import { FaTag, FaHourglassStart, FaHourglassEnd, FaStickyNote } from "react-icons/fa";
import "./ActivityForm.less";

/**
 * Az ActivityForm lehetőséget ad új tevékenység létrehozására vagy meglévő tevékenység szerkesztésére.
 * 
 * @param onClose - Callback függvény az űrlap bezárására.
 * @param activityToEdit - (Opcionális) A szerkesztendő tevékenység adatai.
 * @param onUpdate - Callback függvény, amely a szerkesztett tevékenység frissítése után hívódik meg.
 */
export function ActivityForm({
    onClose,
    activityToEdit,
    onUpdate,
}: {
    onClose: () => void;
    activityToEdit?: Activity;
    onUpdate: (updatedActivity: Activity) => void;
}) {
    const [title, setTitle] = useState(activityToEdit?.title || "");
    const [description, setDescription] = useState(activityToEdit?.description || "");
    const [startTime, setStartTime] = useState(activityToEdit?.startTime || "");
    const [endTime, setEndTime] = useState(activityToEdit?.endTime || "");
    const [location, setLocation] = useState(activityToEdit?.location || "");
    const [errors, setErrors] = useState<{ [key: string]: string }>({}); // Inkonzisztenciák nyilvántartása

    /**
     * Az űrlap beküldése: ellenőrzi az adatokat, majd menti vagy frissíti a tevékenységet.
     */
    const handleSubmit = () => {
        const newErrors: { [key: string]: string } = {};

        // Ellenőrzések
        if (!title) newErrors.title = "Title is required.";
        if (!startTime) newErrors.startTime = "Start time is required.";
        if (!endTime) newErrors.endTime = "End time is required.";

        if (new Date(endTime) < new Date(startTime)) {
            newErrors.endTime = "End time cannot be earlier than start time.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Az új tevékenység létrehozása
        const newActivity: Activity = { id: crypto.randomUUID(), title, startTime, endTime, description, location };

        if (activityToEdit) {
            updateActivityInLocalStorage(activityToEdit, newActivity);
            onUpdate(newActivity);
        } else {
            saveActivityToLocalStorage(newActivity);
        }

        onClose();
    };

    return (
        <div className="activity-form">
            <h2>{activityToEdit ? "Edit Activity" : "Add New Activity"}</h2>
            <div className="form-field">
                <IconContext.Provider value={{ className: "input-icon" }}>
                    <FaTag />
                </IconContext.Provider>
                <input
                    type="text"
                    value={title}
                    onInput={(e) => {
                        setTitle((e.target as HTMLInputElement).value);
                        setErrors((prev) => ({ ...prev, title: "" }));
                    }}
                    placeholder="Enter activity title"
                    required
                />
                {errors.title && <span className="error-message">{errors.title}</span>}
            </div>
            <div className="form-field-time">
                <div className="form-field">
                    <IconContext.Provider value={{ className: "input-icon" }}>
                        <FaHourglassStart />
                    </IconContext.Provider>
                    <input
                        type="datetime-local"
                        value={startTime}
                        onInput={(e) => {
                            setStartTime((e.target as HTMLInputElement).value);
                            setErrors((prev) => ({ ...prev, startTime: "" }));
                        }}
                    />
                    {errors.startTime && <span className="error-message">{errors.startTime}</span>}
                </div>
                <div className="form-field">
                    <IconContext.Provider value={{ className: "input-icon" }}>
                        <FaHourglassEnd />
                    </IconContext.Provider>
                    <input
                        type="datetime-local"
                        value={endTime}
                        onInput={(e) => {
                            setEndTime((e.target as HTMLInputElement).value);
                            setErrors((prev) => ({ ...prev, endTime: "" }));
                        }}
                    />
                    {errors.endTime && <span className="error-message">{errors.endTime}</span>}
                </div>
            </div>
            <div className="form-field">
                <IconContext.Provider value={{ className: "input-icon" }}>
                    <FaStickyNote />
                </IconContext.Provider>
                <textarea
                    value={description}
                    onInput={(e) => setDescription((e.target as HTMLTextAreaElement).value)}
                    placeholder="Enter description"
                />
            </div>
            <LocationPicker location={location} setLocation={setLocation} />
            <div className="form-buttons">
                <button className="back-button" onClick={onClose}>Back</button>
                <button className="submit-button" onClick={handleSubmit}>Submit</button>
            </div>
        </div>
    );
}
