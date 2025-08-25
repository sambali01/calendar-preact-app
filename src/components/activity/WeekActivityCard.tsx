import { Activity } from "../../types/Activity";
import { IconContext } from "react-icons";
import { FaClock } from "react-icons/fa";
import { useRef, useEffect, useState, JSX } from "react";
import ReactDOM from "react-dom";
import "./WeekActivityCard.less";

/**
 * Egy heti tevékenységet reprezentáló kártya.
 * 
 * Ez a komponens a tevékenység adatait jeleníti meg (pl. cím, időpontok) 
 * dinamikusan méretezett tartalommal, amely alkalmazkodik a rendelkezésre álló helyhez.
 * 
 * @param activity - A tevékenység adatai, amelyet meg kell jeleníteni.
 * @param style - Egyedi CSS-stílusok az elhelyezkedéshez (pl. magasság, top).
 * @param onClick - Callback függvény, amely a kártyára kattintáskor hívódik meg.
 */
export function WeekActivityCard({
    activity,
    style,
    onClick,
}: {
    activity: Activity;
    style?: React.CSSProperties;
    onClick: () => void;
}) {
    const { title, startTime, endTime } = activity;

    const containerRef = useRef<HTMLDivElement>(null); // Referencia a kártya DOM-elemére
    const [content, setContent] = useState<JSX.Element[]>([]); // Kártya megjelenítendő tartalma

    useEffect(() => {
        if (containerRef.current) {
            const maxHeight = containerRef.current.offsetHeight;

            // Összes lehetséges tartalmi elem előkészítése
            const elements = [
                <h4 className="title" key="title">
                    {title}
                </h4>,
                <div className="time" key="time">
                    <IconContext.Provider value={{ className: "week-icon" }}>
                        <FaClock />
                    </IconContext.Provider>
                    {new Date(startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} -{" "}
                    {new Date(endTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>,
            ];

            // Az elemek hozzáadása, amíg azok beleférnek a konténerbe
            const renderedContent: JSX.Element[] = [];
            const tempContainer = document.createElement("div"); // Ideiglenes konténer a DOM méretvizsgálatához
            tempContainer.style.position = "absolute";
            tempContainer.style.visibility = "hidden";
            tempContainer.style.height = "auto";
            tempContainer.style.width = "100%";
            document.body.appendChild(tempContainer);

            for (const element of elements) {
                ReactDOM.render(element, tempContainer); // Az elem renderelése az ideiglenes konténerbe

                if (tempContainer.offsetHeight <= maxHeight) {
                    renderedContent.push(element); // Elem hozzáadása, ha elfér
                } else {
                    break; // Kilépünk, ha nem fér el az elem
                }
            }

            ReactDOM.unmountComponentAtNode(tempContainer); // Az ideiglenes konténer ürítése
            document.body.removeChild(tempContainer); // Az ideiglenes konténer eltávolítása
            setContent(renderedContent); // Az elférő elemek beállítása a tartalomban
        }
    }, [activity, style]);

    return (
        <div className="week-activity-card" style={style} ref={containerRef} onClick={onClick}>
            <div className="content">{content}</div>
        </div>
    );
}
