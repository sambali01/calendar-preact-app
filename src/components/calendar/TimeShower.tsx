import { useState, useEffect } from "preact/hooks";
import "./TimeShower.less";

/**
 * Az aktuális időt másodperc pontossággal kijelző komponens.
 * 
 * Ez a komponens másodpercenként frissíti az aktuális időt.
 */
export function TimeShower() {
    const [currentTime, setCurrentTime] = useState<string>("");

    // Másodpercre pontos idő frissítése
    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setCurrentTime(
                now.toLocaleString("en-En", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" })
            );
        }, 1000);
        return () => clearInterval(interval); // Tisztítás az eltávolításnál
    }, []);

    return (
        <div className="current-time">{currentTime}</div>
    );
}