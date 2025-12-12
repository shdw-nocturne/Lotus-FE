import { Outlet } from "react-router-dom";
import { JobsFooter } from "./jobs-footer";
import { JobsHeader } from "./jobs-header";

export const JobsLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <JobsHeader />
      <main className="flex-1 container mx-auto ">
        <Outlet />
      </main>
      <JobsFooter />
    </div>
  );
};
