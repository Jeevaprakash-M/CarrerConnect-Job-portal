import { Routes, Route, useLocation } from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Jobs from "./pages/Jobs"

import JobSeekerDashboard from "./pages/JobSeekerDashboard"
import EmployerDashboard from "./pages/EmployerDashboard"
import AdminDashboard from "./pages/AdminDashboard"
import EmployerVerification from "./pages/EmployerVerification"
import JobSeekerProfile from "./pages/JobSeekerProfile"
import JobDetails from "./pages/JobDetails"
import PostJob from "./pages/PostJob"
import AdminApproval from "./pages/AdminApproval"
import EmployerApplicants from "./pages/EmployerApplicants"
import Navbar from "./components/Navbar"
import NotFound from "./pages/NotFound"
import MyApplications from "./pages/MyApplications"
import Notifications from "./pages/Notifications"
import SavedJobs from "./pages/SavedJobs"
import ManageJobs from "./pages/ManageJobs"
import UserManagement from "./pages/UserManagement"
import AdminAnalytics from "./pages/AdminAnalytics"

function AppContent() {
  const location = useLocation()

  const hideNavbarRoutes = [
    "/dashboard",
    "/employer",
    "/admin",
    "/applications",
    "/notifications",
    "/saved-jobs",
    "/jobseeker-profile",
    "/applicants",
    "/post-job",
    "/manage-jobs",
    "/employer-verification",
    "/admin-approval",
    "/user-management",
    "/admin-analytics"
  ]

  return (
    <>
      {!hideNavbarRoutes.includes(location.pathname) && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />

        <Route path="/dashboard" element={<JobSeekerDashboard />} />
        <Route path="/employer" element={<EmployerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/employer-verification" element={<EmployerVerification />} />
        <Route path="/jobseeker-profile" element={<JobSeekerProfile />} />

        <Route path="/job-details/:id" element={<JobDetails />} />

        <Route path="/post-job" element={<PostJob />} />
        <Route path="/admin-approval" element={<AdminApproval />} />
        <Route path="/applicants" element={<EmployerApplicants />} />

        <Route path="/applications" element={<MyApplications />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/saved-jobs" element={<SavedJobs />} />
        <Route path="/manage-jobs" element={<ManageJobs />} />
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="/admin-analytics" element={<AdminAnalytics />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default AppContent