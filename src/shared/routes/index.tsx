import { SignUp } from "@/features/jobs/pages/sign-up";
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { JobsLayout } from "../../features/jobs/components/jobs-layout";
import { Jobs } from "../../features/jobs/pages/jobs";
import { SignIn } from "../../features/jobs/pages/sign-in";
import { RecruiterLayout } from "../../features/recruiter/components/recruiter-layout";
import { Recruiter } from "../../features/recruiter/pages/recruiter";
import { RecruiterSignIn } from "../../features/recruiter/pages/recruiter-sign-in";
import { Unauthorized } from "../pages/unauthorized";
import { ProtectedRoute } from "./protected-route";
import { PublicJobsRoute } from "./public-jobs-route";
import { PublicRoute } from "./public-route";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/jobs" replace />,
  },
  {
    path: "/sign-in",
    element: (
      <PublicRoute>
        <SignIn />
      </PublicRoute>
    ),
  },
  {
    path: "/sign-up",
    element: (
      <PublicRoute>
        <SignUp />
      </PublicRoute>
    ),
  },
  {
    path: "/recruiter/sign-in",
    element: (
      <PublicRoute>
        <RecruiterSignIn />
      </PublicRoute>
    ),
  },
  {
    path: "/unauthorized",
    element: <Unauthorized />,
  },
  {
    path: "/jobs",
    element: (
      <PublicJobsRoute>
        <JobsLayout />
      </PublicJobsRoute>
    ),
    children: [
      {
        index: true,
        element: <Jobs />,
      },
    ],
  },
  {
    path: "/recruiter",
    element: (
      <ProtectedRoute allowedRoles={["RECRUITER"]}>
        <RecruiterLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Recruiter />,
      },
    ],
  },
];
