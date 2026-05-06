import { onMount, onCleanup } from "solid-js";
// Notice the 'type' keyword added below
import {
  createGrid,
  ModuleRegistry,
  ClientSideRowModelModule,
} from "ag-grid-community";
import type { GridOptions } from "ag-grid-community";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([ClientSideRowModelModule]);

export default function App() {
  let gridContainer: HTMLDivElement | undefined;

  const gridOptions: GridOptions = {
    rowData: [
      { flight: "N123AB", status: "Airborne", alt: 35000, type: "Boeing 737" },
      { flight: "DAL456", status: "Landed", alt: 0, type: "Airbus A321" },
    ],
    columnDefs: [
      { field: "flight" },
      {
        field: "type",
        headerName: "Aircraft Type",
        editable: true,
        cellEditor: "agSelectCellEditor",
        cellEditorParams: {
          values: [
            "Boeing 737",
            "Airbus A321",
            "Cessna 172",
            "Gulfstream G650",
          ],
        },
      },
      // -----------------------------------
      { field: "status" },
      { field: "alt" },
    ],
    defaultColDef: {
      flex: 1,
      editable: false, // Keep others read-only by default
    },
  };
  a;

  onMount(() => {
    if (gridContainer) {
      const api = createGrid(gridContainer, gridOptions);
      onCleanup(() => api.destroy());
    }
  });

  return (
    <div style="padding: 20px; background: #121212; min-height: 100vh; color: white;">
      <h2>Aviation Lab (Stable Build)</h2>
      <div
        ref={gridContainer}
        class="ag-theme-alpine-dark"
        style="height: 500px; width: 100%;"
      ></div>
    </div>
  );
}
