import { useState, useEffect } from "preact/hooks";
import { IconContext } from "react-icons";
import { FaChevronLeft, FaChevronRight, FaCircle } from "react-icons/fa";
import "./SeasonalView.less";
import { getActivitiesFromLocalStorage } from "../../../utils/useLocalStorage";

// A szezonok statikusan, minden szezon három hónapot tartalmaz.
const SEASONS = [
    { name: "First Quarter", months: ["January", "February", "March"], monthIndexes: [0, 1, 2] },
    { name: "Second Quarter", months: ["April", "May", "June"], monthIndexes: [3, 4, 5] },
    { name: "Third Quarter", months: ["July", "August", "September"], monthIndexes: [6, 7, 8] },
    { name: "Fourth Quarter", months: ["October", "November", "December"], monthIndexes: [9, 10, 11] },
];

/**
 * A SeasonalView komponens megjelenít egy negyedévet, az egyes hónapokkal és a hozzájuk tartozó napokkal.
 * Lehetővé teszi a szezonok közötti navigálást, és megjeleníti, ha egy adott napon tevékenység van bejegyezve.
 * 
 * @returns A szezonok megjelenítéséért felelős komponens.
 */
export function SeasonalView() {
    // Az aktuálisan kijelölt szezon indexe
    const [currentSeasonIndex, setCurrentSeasonIndex] = useState(0);

    // Az aktuális év, amelyet a szezonváltás során is frissítünk
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    /**
     * Az aktuális hónap alapján automatikusan beállítja a megfelelő szezon indexét.
     * Az effect csak egyszer fut le, amikor a komponens betöltődik.
     */
    useEffect(() => {
        const currentMonth = new Date().getMonth();  // Lekérjük az aktuális hónapot (0-11)

        if (currentMonth >= 0 && currentMonth <= 2) {
            setCurrentSeasonIndex(0); // First Quarter (jan-mar)
        } else if (currentMonth >= 3 && currentMonth <= 5) {
            setCurrentSeasonIndex(1); // Second Quarter (apr-jun)
        } else if (currentMonth >= 6 && currentMonth <= 8) {
            setCurrentSeasonIndex(2); // Third Quarter (jul-szep)
        } else {
            setCurrentSeasonIndex(3); // Fourth Quarter (okt-dec)
        }
    }, []);  // Az effect csak egyszer fut le, amikor a komponens betöltődik

    /**
     * Az előző szezonr váltás.
     * Ha az első szezonban vagyunk, akkor az előző szezon az utolsó szezon lesz.
     */
    const handlePrevSeason = () => {
        if (currentSeasonIndex === 0) {
            setCurrentSeasonIndex(SEASONS.length - 1);  // Ha az első szezon vagyunk, lépjünk vissza az őszre
            setCurrentYear(currentYear - 1);  // Évet csökkentünk
        } else {
            setCurrentSeasonIndex(currentSeasonIndex - 1);  // Előző szezon
        }
    };

    /**
     * A következő szezonra váltás.
     * Ha az utolsó szezonban vagyunk, akkor a következő szezon az első lesz.
     */
    const handleNextSeason = () => {
        if (currentSeasonIndex === SEASONS.length - 1) {
            setCurrentSeasonIndex(0);  // Ha az utolsó szezon vagyunk, lépjünk előre a télre
            setCurrentYear(currentYear + 1);  // Évet növelünk
        } else {
            setCurrentSeasonIndex(currentSeasonIndex + 1);  // Következő szezon
        }
    };

    /**
     * Visszaadja egy adott hónap napjainak számát egy évben.
     * 
     * @param year Az év, amelyre vonatkozóan a hónap napjait szeretnénk lekérdezni.
     * @param month A hónap indexe (0 - 11).
     * @returns A hónapban található napok száma.
     */
    const getMonthDays = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    // A localstorage-ból lekért tevékenységek
    const activities = getActivitiesFromLocalStorage();

    /**
     * Ellenőrzi, hogy egy adott napra esik-e tevékenység.
     * 
     * @param date A vizsgált dátum.
     * @returns Igaz, ha van tevékenység a megadott napon, különben hamis.
     */
    const isActivityOnDate = (date: Date) => {
        return activities.some((activity) => {
            const activityStart = new Date(activity.startTime);
            const activityEnd = new Date(activity.endTime);

            // Az adott nap kezdete és vége
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0); // Az adott nap kezdete (00:00:00)
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999); // Az adott nap vége (23:59:59)

            // Feltételek, hogy belelóg-e a napba
            const startsOnDay = activityStart >= startOfDay && activityStart <= endOfDay;
            const endsOnDay = activityEnd >= startOfDay && activityEnd <= endOfDay;
            const spansDay = activityStart <= startOfDay && activityEnd >= endOfDay;

            // Ha a tevékenység bármelyik feltételt teljesíti, igazat adunk
            return startsOnDay || endsOnDay || spansDay;
        });
    };

    // Az aktuális szezon hónapjai
    const { months } = SEASONS[currentSeasonIndex];

    return (
        <div className="seasonal-view">
            <div className="seasonal-header">
                <button onClick={handlePrevSeason} className="nav-button">
                    <FaChevronLeft />
                </button>
                <h2>"{SEASONS[currentSeasonIndex].name} of {currentYear}"</h2>
                <button onClick={handleNextSeason} className="nav-button">
                    <FaChevronRight />
                </button>
            </div>

            <div className="months-container">
                {months.map((monthName, index) => {
                    const monthIndex = new Date(`${monthName} 1, ${currentYear}`).getMonth();
                    const daysInMonth = getMonthDays(currentYear, monthIndex);

                    // Get the first day of the month's weekday index (0=Sunday, 6=Saturday)
                    const firstDay = new Date(currentYear, monthIndex, 1).getDay();

                    return (
                        <div key={monthName} className="month-container">
                            <h3>
                                {monthName} {currentYear}
                            </h3>
                            <table>
                                <thead>
                                    <tr>
                                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                                            <th key={day}>{day}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {Array.from({ length: Math.ceil((daysInMonth + firstDay) / 7) }, (_, row) => (
                                        <tr key={row}>
                                            {Array.from({ length: 7 }, (_, col) => {
                                                const day = row * 7 + col - firstDay + 1;
                                                const date = new Date(currentYear, monthIndex, day);
                                                return day > 0 && day <= daysInMonth ? (
                                                    <td
                                                        key={col}
                                                        className={isActivityOnDate(date) ? "has-activity" : ""}
                                                    >
                                                        {day}
                                                        {isActivityOnDate(date) && (
                                                            <IconContext.Provider value={{ className: "activity-dot" }}>
                                                                <FaCircle />
                                                            </IconContext.Provider>
                                                        )}
                                                    </td>
                                                ) : (
                                                    <td key={col} className="empty"></td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
