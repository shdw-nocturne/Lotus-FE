import { TanstackProvider } from "@/provider/tanstack-provider";
import { ThemeProvider } from "@/provider/theme-provider";
import type { ComponentProps } from "react";
import { StrictMode } from "react";
import { RouterProvider } from "react-router-dom";

interface AppProviderProps {
  router: ComponentProps<typeof RouterProvider>["router"];
}

export const AppProvider = ({ router }: AppProviderProps) => {
  return (
    <StrictMode>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <TanstackProvider>
          <RouterProvider router={router} />
        </TanstackProvider>
      </ThemeProvider>
    </StrictMode>
  );
};
