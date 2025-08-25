import { useEffect, useRef, useState } from "preact/hooks";
import { getActivitiesFromLocalStorage } from "../../../utils/useLocalStorage";
import { WeekActivityCard } from "../../activity/WeekActivityCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Activity } from "../../../types/Activity";
import "./WeeklyView.less";

/**
 * A heti nézet megjelenítésére szolgáló komponens.
 * 
 * Ez a komponens felelős a tevékenységek heti bontásban történő megjelenítéséért,
 * valamint a hetek navigálásáért előre és hátra.
 * 
 * @param onActivityClick - Callback függvény, amely egy tevékenységre való kattintáskor hívódik meg.
 */
export function WeeklyView({ onActivityClick }: { onActivityClick: (activity: Activity) => void }) {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isAnimating, setIsAnimating] = useState(false); // Hetek közti animáció állapota
    const containerRef = useRef<HTMLDivElement>(null); // A táblázat DOM-referenciája az animációhoz

    /**
     * Betölti az aktivitásokat a localStorage-ból.
     */
    const loadActivities = () => {
        const storedActivities = getActivitiesFromLocalStorage();
        setActivities(storedActivities);
    };

    useEffect(() => {
        loadActivities(); // Alapértelmezett aktivitások betöltése

        window.addEventListener("storage", loadActivities); // Figyel a localStorage változásaira

        return () => {
            window.removeEventListener("storage", loadActivities);
        };
    }, []);

    const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const today = new Date();
    const [currentStartOfWeek, setCurrentStartOfWeek] = useState(
        new Date(today.setDate(today.getDate() - today.getDay() + 1))
    );

    /**
     * Generálja a hét napjait a megadott kezdőnaptól.
     */
    const weekDays = Array.from({ length: 7 }).map((_, i) => {
        const day = new Date(currentStartOfWeek);
        day.setDate(currentStartOfWeek.getDate() + i);
        return {
            name: daysOfWeek[i],
            date: day.toISOString().slice(0, 10), // "YYYY-MM-DD" formátum
            displayDate: day.toLocaleDateString("en-EN", { month: "short", day: "numeric" }),
            fullDate: day,
        };
    });

    /**
     * Generálja a 30 perces időablakokat egy adott napra.
     */
    const generateTimeSlots = (day: Date) =>
        Array.from({ length: 48 }).map((_, i) => { // 48 darab 30 perces slot lesz
            const slotStartDate = new Date(day);
            slotStartDate.setHours(Math.floor(i / 2), (i % 2) * 30, 0, 0); // Óra:Perc (pl. 0:00, 0:30)

            const slotEndDate = new Date(slotStartDate);
            slotEndDate.setMinutes(slotStartDate.getMinutes() + 30); // 30 perc hosszúságú slot

            return {
                startTime: slotStartDate,
                endTime: slotEndDate,
            };
        });

    /**
     * Heti navigáció animációval (jobbra vagy balra).
     * 
     * @param direction - Az animáció iránya ("left" vagy "right").
     * @param onAnimationEnd - Callback, amely az animáció végeztével hívódik meg.
     */
    const animateScroll = (direction: "left" | "right", onAnimationEnd: () => void) => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const startTime = performance.now();
        const duration = 200; // Animáció időtartama (ms)
        const startX = 0; // Kezdőpozíció
        const endX = direction === "left" ? -100 : 100; // Célpozíció (százalékban)
        const totalDistance = endX - startX;

        setIsAnimating(true);

        const step = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1); // Animáció aránya (0-1)
            const easeProgress = 1 - Math.pow(1 - progress, 3); // Könnyítés (ease-out)
            const translateX = startX + easeProgress * totalDistance;

            container.style.transform = `translateX(${translateX}%)`;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                container.style.transform = ""; // Visszaállítjuk az eltolást
                setIsAnimating(false);
                onAnimationEnd(); // Hívjuk az animáció végi logikát
            }
        };

        requestAnimationFrame(step);
    };

    /**
     * Visszalép az előző hétre.
     */
    const goToPreviousWeek = () => {
        if (isAnimating) return; // Ha épp animálunk, ne kezdjünk új animációt
        animateScroll("right", () => {
            const newStartOfWeek = new Date(currentStartOfWeek);
            newStartOfWeek.setDate(newStartOfWeek.getDate() - 7);
            setCurrentStartOfWeek(newStartOfWeek);
        });
    };

    /**
     * Tovább lép a következő hétre.
     */
    const goToNextWeek = () => {
        if (isAnimating) return; // Ha épp animálunk, ne kezdjünk új animációt
        animateScroll("left", () => {
            const newStartOfWeek = new Date(currentStartOfWeek);
            newStartOfWeek.setDate(newStartOfWeek.getDate() + 7);
            setCurrentStartOfWeek(newStartOfWeek);
        });
    };

    return (
        <div className="weekly-container">
            <div className="navigation">
                <button className="nav-button" onClick={goToPreviousWeek} disabled={isAnimating}>
                    <FaArrowLeft />
                    Previous Week
                </button>
                <button className="nav-button" onClick={goToNextWeek} disabled={isAnimating}>
                    Next Week
                    <FaArrowRight />
                </button>
            </div>
            <div className="weekly-view" ref={containerRef}>
                <div className="table">
                    <div className="row header-row">
                        <div className="cell empty-cell"></div>
                        {weekDays.map((day) => (
                            <div className="cell header-cell" key={day.date}>
                                <div className="day-name">{day.name}</div>
                                <div className="day-date">{day.displayDate}</div>
                            </div>
                        ))}
                    </div>

                    {Array.from({ length: 48 }).map((_, slotIndex) => (
                        <div className="row" key={slotIndex}>
                            <div className="cell time-cell">
                                {`${Math.floor(slotIndex / 2)}:${slotIndex % 2 === 0 ? "00" : "30"}`}
                            </div>
                            {weekDays.map((day) => (
                                <div className="cell day-cell" key={day.date}>
                                    {generateTimeSlots(day.fullDate)[slotIndex] &&
                                        activities
                                            .filter((activity) => {
                                                const activityStart = new Date(activity.startTime);
                                                const activityEnd = new Date(activity.endTime);
                                                const slot = generateTimeSlots(day.fullDate)[slotIndex];

                                                // akkor teszünk egy slot-ba egy tevékenységet, ha a slot napjára esik és
                                                // a slot kezdeti és végidőpontja közé esik a kezdete
                                                return (
                                                    activityStart.toISOString().slice(0, 10) === day.date &&
                                                    activityEnd.toISOString().slice(0, 10) === day.date &&
                                                    activityStart >= slot.startTime &&
                                                    activityStart < slot.endTime
                                                );
                                            })
                                            .map((activity, activityIndex) => {
                                                // a tevékenység pozíciója a naptárban megegyezik a kezdési időpontjával,
                                                // a tevékenység magassága pedig arányos az időtartamával, ezeket beállítjuk
                                                const activityStart = new Date(activity.startTime);
                                                const activityEnd = new Date(activity.endTime);

                                                const slot = generateTimeSlots(day.fullDate)[slotIndex];
                                                const startMinutes = (activityStart.getTime() - slot.startTime.getTime()) / 60000;
                                                const durationMinutes = (activityEnd.getTime() - activityStart.getTime()) / 60000;

                                                const slotHeight = 40;
                                                const top = (startMinutes / 30) * slotHeight;
                                                const height = (durationMinutes / 30) * slotHeight;

                                                return (
                                                    <WeekActivityCard
                                                        key={activityIndex}
                                                        activity={activity}
                                                        style={{
                                                            top: `${top}px`,
                                                            height: `${height}px`,
                                                        }}
                                                        onClick={() => onActivityClick(activity)}
                                                    />
                                                );
                                            })}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
