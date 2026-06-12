import Sidebar from "../components/Sidebar"

function JobSeekerDashboard() {

  return (

    <div className="flex bg-[#020817] min-h-screen">

      <Sidebar role="jobseeker" />

      <div className="flex-1 ml-72 p-10">

        <h1 className="text-4xl font-bold text-white">

          Welcome Back 👋

        </h1>

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">

            <h2 className="text-gray-400">
              Applied Jobs
            </h2>

            <h1 className="text-5xl font-bold text-white mt-4">
              24
            </h1>

          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">

            <h2 className="text-gray-400">
              Saved Jobs
            </h2>

            <h1 className="text-5xl font-bold text-white mt-4">
              12
            </h1>

          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">

            <h2 className="text-gray-400">
              Interviews
            </h2>

            <h1 className="text-5xl font-bold text-white mt-4">
              5
            </h1>

          </div>

        </div>

      </div>

    </div>

  )

}

export default JobSeekerDashboard