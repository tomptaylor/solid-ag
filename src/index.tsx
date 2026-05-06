/* CSS FIRST */
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

/* THEN CODE */
import { render } from "solid-js/web";
import App from "./App";

render(() => <App />, document.getElementById("root")!);
