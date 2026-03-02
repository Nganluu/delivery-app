export const API_ROUTES = {
  SHIPMENTS: {
    BASE: "/shipments",
    BY_ID: (id: string) => `/shipments/${id}`,
  },
  STATUSES: {
    BASE: "/statuses",
  },
  ASSIGNMENTS: {
    BASE: "/assignments",
  },
} as const;
