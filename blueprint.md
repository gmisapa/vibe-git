# Project Blueprint

## Overview

This project is a client-side data visualization tool. It allows users to upload a CSV or Excel file, and the application will parse the data and display it as a highly interactive and customizable chart directly in the browser. This is achieved using the powerful D3.js library for visualization.

## Current Implementation

### Features:
*   **File Upload:** Users can select a local CSV or Excel file.
*   **Automatic Reload:** After a file is uploaded once, its data is stored in the browser's session. When code changes cause the app to reload, the chart is automatically regenerated with the last used data, eliminating the need for repeated manual uploads.
*   **Data Parsing:** The application uses the SheetJS library to parse uploaded data in the browser. It gracefully handles non-numeric or empty data cells by converting them to `0`.
*   **D3.js Visualization:** The parsed data is rendered as a grouped bar chart using the D3.js library. This format is excellent for clearly identifying and comparing the values of different data series for each category.
*   **User Feedback:** The application provides clear feedback, displaying a loading indicator while processing and showing specific error messages if something goes wrong. A completion message is shown when the chart is successfully rendered.

### Design and Style:
*   **Layout:** A clean, centered interface focused on the file upload and chart display.
*   **Components:**
    *   A styled file input button.
    *   An SVG container for the D3.js chart with a "Value" label on the Y-axis.
    *   A color-coded legend to identify data series.
    *   A loading spinner, an error message box, and a completion message.

## Plan for Current Request: "Automatically reload the CSV file after modification"

1.  **Analyze Request:** The user wants the application to automatically re-render the chart with the last uploaded file after code modifications, which cause a page reload.
2.  **Implement Session Storage:**
    *   In the `handleFile` function, after the file is read into an `ArrayBuffer` by the `FileReader`, it will be converted to a Base64 string.
    *   This string will be saved to the browser's `sessionStorage` alongside the filename.
3.  **Create a Page Load Handler:**
    *   A new function, `loadFromSession()`, will be created.
    *   This function will run as soon as the `main.js` script is loaded.
    *   It will check if file data exists in `sessionStorage`.
    *   If it exists, it will decode the Base64 string back into an `ArrayBuffer` and call the main `processData` function.
4.  **Refactor Processing Logic:**
    *   The core data parsing and chart rendering logic will be moved from the `FileReader`'s `onload` event into a new dedicated function, `processData(arrayBuffer)`, so it can be called by both the file upload event and the session load handler.
