import { NavLink, useNavigate } from "react-router-dom";

function Sidebar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  // ACTIVE STYLE (FULL WIDTH FIXED)
  const navStyle = ({ isActive }) =>
    isActive
      ? "w-full bg-blue-600 px-5 py-4 rounded-2xl text-white transition duration-300 block"
      : "w-full bg-[#020817] hover:bg-blue-600 px-5 py-4 rounded-2xl text-white transition duration-300 block";

  const roleColor =
    role === "admin"
      ? "bg-red-600"
      : role === "employer"
      ? "bg-green-600"
      : "bg-blue-600";

  return (
    <div className="fixed left-0 top-0 w-72 h-screen bg-[#0f172a] border-r border-[#1e293b] p-8 overflow-y-auto z-50">

      {/* LOGO */}
      <h1 className="text-3xl font-bold text-white mb-2">
        Career<span className="text-blue-500">Connect</span>
      </h1>

      {/* ROLE BADGE */}
      {role && (
        <div className="mb-8">
          <span
            className={`inline-block px-4 py-1 text-sm font-semibold rounded-full text-white capitalize ${roleColor}`}
          >
            {role}
          </span>
        </div>
      )}

      {/* NAV ITEMS */}
      <div className="flex flex-col gap-5">

        {/* HOME */}
        <NavLink to="/" className={navStyle}>
          Home
        </NavLink>

        {/* JOB SEEKER */}
        {role === "jobseeker" && (
          <>
            <NavLink to="/dashboard" className={navStyle}>
              Dashboard
            </NavLink>

            <NavLink to="/jobs" className={navStyle}>
              Jobs
            </NavLink>

            <NavLink to="/applications" className={navStyle}>
              My Applications
            </NavLink>

            <NavLink to="/jobseeker-profile" className={navStyle}>
              Profile
            </NavLink>

            <NavLink to="/notifications" className={navStyle}>
              Notifications
            </NavLink>

            <NavLink to="/saved-jobs" className={navStyle}>
              Saved Jobs
            </NavLink>
          </>
        )}

        {/* EMPLOYER */}
        {role === "employer" && (
          <>
            <NavLink to="/employer" className={navStyle}>
              Dashboard
            </NavLink>

            <NavLink to="/post-job" className={navStyle}>
              Post Job
            </NavLink>

            <NavLink to="/manage-jobs" className={navStyle}>
              Manage Jobs
            </NavLink>

            <NavLink to="/applicants" className={navStyle}>
              Applicants
            </NavLink>

            <NavLink to="/employer-verification" className={navStyle}>
              Verification
            </NavLink>
          </>
        )}

        {/* ADMIN */}
        {role === "admin" && (
          <>
            <NavLink to="/admin" className={navStyle}>
              Dashboard
            </NavLink>

            <NavLink to="/admin-approval" className={navStyle}>
              Employer Approval
            </NavLink>

            <NavLink to="/user-management" className={navStyle}>
              User Management
            </NavLink>

            <NavLink to="/admin-analytics" className={navStyle}>
              Analytics
            </NavLink>
          </>
        )}
      </div>

      {/* LOGOUT */}
      <button
        onClick={handleLogout}
        className="w-full mt-10 bg-red-600 hover:bg-red-700 py-4 rounded-2xl text-white font-semibold transition duration-300"
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;