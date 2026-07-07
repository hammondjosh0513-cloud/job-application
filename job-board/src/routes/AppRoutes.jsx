import { Routes, Route } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import JobsPage from "../pages/JobsPage";
import CreateJobPage from "../pages/CreateJobPage";
import EditJobPage from "../pages/EditJobPage";
import JobDetailsPage from "../pages/JobDetailsPage";
import ApplyPage from "../pages/ApplyPage";
import ApplicationPage from "../pages/ApplicationPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/jobs" element={<JobsPage />} />
      <Route path="/jobs/create" element={<CreateJobPage />} />
      <Route path="/jobs/:id" element={<JobDetailsPage />} />
      <Route path="/jobs/:id/edit" element={<EditJobPage />} />
      <Route path="/jobs/:id/apply" element={<ApplyPage />} />
      <Route path="/applications/:id" element={<ApplicationPage />} />
    </Routes>
  );
}

export default AppRoutes;