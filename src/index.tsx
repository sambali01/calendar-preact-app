import { render } from "preact";
import { App } from "./App";
import "./index.less";

/**
 * Az index.tsx a fő belépési pontja az alkalmazásnak.
 * - Az `App` komponenst megjeleníti az `app` azonosítójú HTML elemben.
 * - Importálja az alkalmazás globális stílusait az `index.less` fájlból.
 */

// A Preact render függvénye az App komponenst rendereli az "app" id-jú DOM elembe
render(<App />, document.getElementById("app"));