# Delivery App

A React.js application built with TypeScript, Vite, and routing for managing shipments.

## Project Structure

```
src/
├── features/           # Feature-specific components
│   └── shipments/     # Shipment-related pages
│       ├── ShipmentsPage.tsx       # List all shipments
│       ├── ShipmentDetailPage.tsx  # View individual shipment details
│       └── index.ts               # Export shipment components
├── shared/            # Shared components and utilities
├── layouts/           # Layout components
├── routes/            # Routing configuration
│   └── router.tsx     # Application routes setup
├── services/          # Data services and API calls
│   ├── data/          # Mock data files
│   │   └── shipments.json
│   ├── types/         # TypeScript type definitions
│   │   └── shipment.types.ts
│   ├── shipmentService.ts  # Shipment business logic
│   └── index.ts       # Service exports
├── styles/            # Global styles and themes
└── App.tsx           # Main application component
```

## Routes

- `/` - Redirects to shipments page
- `/shipment` - Lists all shipments
- `/shipment/:id` - Shows detailed view of a specific shipment

## Shipment Data Structure

The application uses mock shipment data with the following structure:

```typescript
interface Shipment {
  id: string;
  client_name: string;
  label: string;
  status: "OPEN" | "IN_TRANSIT" | "DELIVERED";
  arrival_date: string;
  delivery_by_date: string;
  eta: string;
  warehouse_id: string;
  assignment_id?: string;
  lat: number;
  lng: number;
}
```

## Features

- **Shipment List**: View all shipments with key information
- **Shipment Details**: Detailed view of individual shipments
- **Status Indicators**: Color-coded status badges
- **Date Formatting**: Human-readable date and time display
- **Responsive Design**: Clean, modern interface

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the displayed local URL (typically `http://localhost:5174`)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Technologies Used

- **React 19** - User interface library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **React Router DOM** - Client-side routing
- **Modern CSS** - Styling (no external CSS framework for now)

## Next Steps

- Add Material-UI components for better styling
- Implement real API integration
- Add shipment filtering and searching
- Integrate with mapping services for location tracking
- Add form components for creating/editing shipments

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
