import { useState } from "preact/hooks";
import { IconContext } from "react-icons";
import { FaMapMarkerAlt } from "react-icons/fa";
import "./LocationPicker.less";

/**
 * A LocationPicker egy helyszínválasztó komponens, amely lehetőséget ad a felhasználónak helyszín megadására térkép segítségével.
 * 
 * @param location - Az aktuálisan kiválasztott helyszín.
 * @param setLocation - Callback függvény, amely frissíti a helyszínt.
 */
export function LocationPicker({
    location,
    setLocation,
}: {
    location: string;
    setLocation: (location: string) => void;
}) {
    const [mapLocation, setMapLocation] = useState(""); // A térképen kiválasztott helyszín

    /**
     * Google Maps megnyitása az aktuális helyszínnel.
     */
    const openMap = () => {
        const googleMapsURL = `https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed&hl=hu`;
        window.open(googleMapsURL, "_blank", "width=800,height=600");
    };

    /**
     * Példaként beállít egy helyszínt (mock funkció).
     */
    const handleMapSelection = () => {
        const mockLocation = "Budapest, Váci út 1.";
        setLocation(mockLocation);
        setMapLocation(mockLocation);
    };

    return (
        <div className="location-picker">
            <IconContext.Provider value={{ className: "input-icon" }}>
                <FaMapMarkerAlt />
            </IconContext.Provider>
            <input
                type="text"
                value={location}
                onInput={(e) => setLocation((e.target as HTMLInputElement).value)}
                placeholder="Enter the location"
            />
            <button onClick={openMap}>See on Google Maps</button>
            {mapLocation && <p>Location from the map: {mapLocation}</p>}
        </div>
    );
}
