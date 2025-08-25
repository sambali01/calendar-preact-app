import { IconContext } from "react-icons";
import { TimeShower } from "../calendar/TimeShower";
import { FaPlus } from "react-icons/fa";
import "./ActionBar.less";

/**
 * Az alkalmazás vezérlő sávja.
 * 
 * Ez a komponens tartalmazza az aktuális idő kijelzését (`TimeShower`) és
 * az új aktivitás létrehozásáért felelős gombot.
 * 
 * @param onNewActivityClicked - Callback függvény, amely a "New Activity" gombra kattintáskor hívódik meg.
 */
export function ActionBar({ onNewActivityClicked }: { onNewActivityClicked: () => void }) {
    return (
        <div className="actionbar">
            <TimeShower />
            <button className="add-activity-button" onClick={onNewActivityClicked}>
                <IconContext.Provider value={{ className: "plus-icon" }}>
                    <FaPlus />
                </IconContext.Provider>
                New Activity
            </button>
        </div>
    );
}