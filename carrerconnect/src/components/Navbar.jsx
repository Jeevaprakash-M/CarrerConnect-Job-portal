import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  // GET ROLE
  const role = localStorage.getItem("role");

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("role");

    navigate("/login");

  };

  // ACTIVE LINK STYLE
  const navStyle = ({ isActive }) =>
    isActive
      ? "text-white font-semibold"
      : "text-gray-300 hover:text-white transition duration-300";

  return (

    <div className="fixed top-0 left-0 w-full bg-[#0f172a]/90 backdrop-blur-md border-b border-[#1e293b] z-50">

      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* LOGO */}
        <Link
          to="/"
          className="text-3xl font-bold text-white"
        >
          Career<span className="text-blue-500">Connect</span>
        </Link>

        {/* MENU */}
        <div className="flex items-center gap-6">

          {/* HOME */}
          <NavLink
            to="/"
            className={navStyle}
          >
            Home
          </NavLink>

          {/* JOB SEEKER */}
          {role === "jobseeker" && (
            <>

              <NavLink
                to="/dashboard"
                className={navStyle}
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/jobs"
                className={navStyle}
              >
                Jobs
              </NavLink>

              <NavLink
                to="/applications"
                className={navStyle}
              >
                Applications
              </NavLink>

              <NavLink
                to="/jobseeker-profile"
                className={navStyle}
              >
                Profile
              </NavLink>

              <NavLink
                to="/notifications"
                className={navStyle}
              >
                Notifications
              </NavLink>

            </>
          )}

          {/* EMPLOYER */}
          {role === "employer" && (
            <>

              <NavLink
                to="/employer"
                className={navStyle}
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/post-job"
                className={navStyle}
              >
                Post Job
              </NavLink>

              <NavLink
                to="/manage-jobs"
                className={navStyle}
              >
                Manage Jobs
              </NavLink>

              <NavLink
                to="/applicants"
                className={navStyle}
              >
                Applicants
              </NavLink>

            </>
          )}

          {/* ADMIN */}
          {role === "admin" && (
            <>

              <NavLink
                to="/admin"
                className={navStyle}
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/admin-approval"
                className={navStyle}
              >
                Approvals
              </NavLink>

              <NavLink
                to="/user-management"
                className={navStyle}
              >
                Users
              </NavLink>

              <NavLink
                to="/admin-analytics"
                className={navStyle}
              >
                Analytics
              </NavLink>

            </>
          )}

          {/* ROLE BADGE */}
          {role && (
            <span className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-xl capitalize font-medium">
              {role}
            </span>
          )}

          {/* AUTH BUTTONS */}
          {role ? (

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl text-white font-semibold transition duration-300"
            >
              Logout
            </button>

          ) : (

            <div className="flex items-center gap-3">

              <NavLink
                to="/login"
                className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl text-white transition duration-300"
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="border border-blue-600 hover:bg-blue-600 px-5 py-2 rounded-xl text-white transition duration-300"
              >
                Register
              </NavLink>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Navbar;