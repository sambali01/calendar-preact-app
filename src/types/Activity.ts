/**
 * Az `Activity` egy típusdefiníció, amely a tevékenységek adatszerkezetét határozza meg.
 * 
 * @interface Activity
 * @member {string} id Egyedi azonosító
 * @member {string} title A tevékenység címe
 * @member {string} startTime A tevékenység kezdési ideje ISO formátumban
 * @member {string} endTime A tevékenység zárási ideje ISO formátumban
 * @member {string} description (Opcionális) A tevékenység leírása
 * @member {string} location (Opcionális) A tevékenység helyszíne
 */
export interface Activity {
    id: string;
    title: string;
    startTime: string;
    endTime: string;
    description?: string;
    location?: string;
}
