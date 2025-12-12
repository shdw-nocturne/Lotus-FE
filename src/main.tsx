import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router-dom";
import "./index.css";
import { AppProvider } from "./provider/app-provider";
import { routes } from "./shared/routes";

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <AppProvider router={router} />
);
