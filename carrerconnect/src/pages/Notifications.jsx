import Sidebar from "../components/Sidebar"
import {
  FaBell,
  FaCheckCircle,
  FaCalendarAlt,
  FaBriefcase
} from "react-icons/fa"

function Notifications() {

  const notifications = [

    {
      id: 1,
      title: "Application Shortlisted",
      message: "Google shortlisted your Frontend Developer application.",
      time: "2 Hours Ago",
      status: "New"
    },

    {
      id: 2,
      title: "Interview Scheduled",
      message: "Microsoft scheduled an interview for Java Developer role.",
      time: "5 Hours Ago",
      status: "New"
    },

    {
      id: 3,
      title: "New Job Match",
      message: "A React Developer position matches your profile.",
      time: "1 Day Ago",
      status: "Read"
    },

    {
      id: 4,
      title: "Application Viewed",
      message: "Amazon recruiter viewed your profile.",
      time: "2 Days Ago",
      status: "Read"
    }

  ]

  return (

    <div className="flex bg-[#020817] min-h-screen pt-28">

      <Sidebar role="jobseeker" />

     <div className="flex-1 ml-72 p-6 md:p-10 overflow-y-auto">

        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Notifications
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Stay updated with your job activities
        </p>

        {notifications.length === 0 ? (

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-10 mt-10 text-center">

            <FaBell className="text-5xl text-blue-500 mx-auto" />

            <h2 className="text-2xl font-bold text-white mt-5">
              No Notifications
            </h2>

            <p className="text-gray-400 mt-3">
              You don't have any notifications yet.
            </p>

          </div>

        ) : (

          <div className="mt-10 space-y-6">

            {notifications.map((item) => (

              <div
                key={item.id}
                className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6 hover:border-blue-500 transition"
              >

                <div className="flex justify-between items-start flex-wrap gap-4">

                  <div className="flex gap-4">

                    <div className="bg-blue-600/20 p-4 rounded-2xl h-fit">

                      {
                        item.title.includes("Interview")
                          ? <FaCalendarAlt className="text-blue-400 text-xl" />
                          : item.title.includes("Shortlisted")
                          ? <FaCheckCircle className="text-green-400 text-xl" />
                          : <FaBriefcase className="text-yellow-400 text-xl" />
                      }

                    </div>

                    <div>

                      <h2 className="text-xl font-bold text-white">
                        {item.title}
                      </h2>

                      <p className="text-gray-400 mt-2">
                        {item.message}
                      </p>

                      <p className="text-gray-500 text-sm mt-3">
                        {item.time}
                      </p>

                    </div>

                  </div>

                  <div className="flex flex-col gap-3">

                    <span
                      className={`px-4 py-2 rounded-xl text-sm font-medium text-center ${
                        item.status === "New"
                          ? "bg-green-600/20 text-green-400"
                          : "bg-gray-600/20 text-gray-400"
                      }`}
                    >
                      {item.status}
                    </span>

                    <button
                      className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-white text-sm"
                    >
                      Mark as Read
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  )

}

export default Notifications