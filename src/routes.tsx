import { Navigate, type RouteObject } from "react-router";
import App from "./App";
import Home from "./pages/Home";

// Every page of the app is listed here, and only here. main.tsx builds the router from this
// array and exposes it as window.__baze.routes so the BAZE preview can list the pages.
export const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
];
