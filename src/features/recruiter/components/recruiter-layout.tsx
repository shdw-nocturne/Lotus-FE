import { Outlet } from "react-router-dom";
import { RecruiterHeader } from "./recruiter-header";
import { RecruiterFooter } from "./recruiter-footer";

export const RecruiterLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <RecruiterHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <RecruiterFooter />
    </div>
  );
};
