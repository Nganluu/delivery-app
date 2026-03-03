# Delivery App

A small React + TypeScript demo app for managing shipments and delivery assignments. It provides shipment search and detail views, assignment sidebars, and uses a simple JSON server as a mock backend.

## Project Structure

- `src/`
  - `api/` – Axios instance, API routes, and interceptors
  - `features/`
    - `assignments/` – Assignments list page and hooks
    - `shipments/` – Shipments pages, styles, and create/edit flows
  - `hooks/` – Shared React hooks (shipments, assignments, debounce)
  - `layouts/` – App layout, header, sidebar, and shipments layout
  - `routes/` – React Router configuration
  - `services/` – Shipments/assignments services, types, mock data
  - `shared/components/` – Reusable UI (sidebars, forms, search, maps, modals)
  - `utils/` – Helpers and logging
- `shipments.json` / `assignments.json` – Mock API data for json-server
- `generate-assignment.js` / `generate-data.js` – Scripts to seed/update mock data

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the mock API server (in one terminal):

   ```bash
   npx json-server --watch shipments.json --port 3001
   ```

3. Run the app (in another terminal):

   ```bash
   npm run dev
   ```

4. Open the URL printed in the terminal (typically http://localhost:5173) in your browser.

## Notes

- The assignments service (`src/services/assignmentService.ts`) currently simulates API calls by reading from `assignments.json`. This is a temporary implementation and can be updated later to call a real assignments API when it is available.


