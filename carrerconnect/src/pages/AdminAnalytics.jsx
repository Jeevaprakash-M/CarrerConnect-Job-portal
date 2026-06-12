import Sidebar from "../components/Sidebar"
import {
  FaUsers,
  FaBriefcase,
  FaBuilding,
  FaFileAlt
} from "react-icons/fa"

function AdminAnalytics() {

  const totalUsers = 1245
  const employers = 145
  const jobsPosted = 532
  const applications = 2340

  return (

    <div className="flex bg-[#020817] min-h-screen pt-28">

      <Sidebar role="admin" />

      <div className="flex-1 ml-72 p-10">

        <h1 className="text-5xl font-bold text-white">
          Analytics Dashboard
        </h1>

        <p className="text-gray-400 mt-3">
          Platform Statistics Overview
        </p>

        {/* ANALYTICS CARDS */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-10">

          <div className="bg-[#0f172a] p-8 rounded-3xl border border-[#1e293b]">

            <FaUsers className="text-blue-500 text-4xl" />

            <h3 className="text-gray-400 mt-4">
              Total Users
            </h3>

            <p className="text-4xl font-bold text-white mt-3">
              {totalUsers}
            </p>

          </div>

          <div className="bg-[#0f172a] p-8 rounded-3xl border border-[#1e293b]">

            <FaBuilding className="text-green-500 text-4xl" />

            <h3 className="text-gray-400 mt-4">
              Employers
            </h3>

            <p className="text-4xl font-bold text-white mt-3">
              {employers}
            </p>

          </div>

          <div className="bg-[#0f172a] p-8 rounded-3xl border border-[#1e293b]">

            <FaBriefcase className="text-yellow-500 text-4xl" />

            <h3 className="text-gray-400 mt-4">
              Jobs Posted
            </h3>

            <p className="text-4xl font-bold text-white mt-3">
              {jobsPosted}
            </p>

          </div>

          <div className="bg-[#0f172a] p-8 rounded-3xl border border-[#1e293b]">

            <FaFileAlt className="text-purple-500 text-4xl" />

            <h3 className="text-gray-400 mt-4">
              Applications
            </h3>

            <p className="text-4xl font-bold text-white mt-3">
              {applications}
            </p>

          </div>

        </div>

        {/* RECENT ACTIVITY */}

        <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8 mt-12">

          <h2 className="text-3xl font-bold text-white">
            Recent Activity
          </h2>

          <div className="space-y-5 mt-8">

            <div className="bg-[#020817] p-5 rounded-2xl">
              <p className="text-white">
                New Employer Registered
              </p>
              <span className="text-gray-400 text-sm">
                2 hours ago
              </span>
            </div>

            <div className="bg-[#020817] p-5 rounded-2xl">
              <p className="text-white">
                25 New Job Applications Submitted
              </p>
              <span className="text-gray-400 text-sm">
                Today
              </span>
            </div>

            <div className="bg-[#020817] p-5 rounded-2xl">
              <p className="text-white">
                New Job Posted by Google
              </p>
              <span className="text-gray-400 text-sm">
                Yesterday
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>

  )
}

export default AdminAnalytics