import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function EmployerDashboard() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const jobsResponse = await axios.get(
        "http://localhost:8080/api/jobs"
      );

      const applicationsResponse = await axios.get(
        "http://localhost:8080/api/applications"
      );

      setJobs(jobsResponse.data);
      setApplications(applicationsResponse.data);

    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  return (
    <div className="flex bg-[#020817] min-h-screen">

      <Sidebar role="employer" />

      <div className="flex-1 ml-72 p-10">

        {/* HEADER */}

        <div className="flex justify-between items-center flex-wrap gap-5">

          <div>

            <h1 className="text-5xl font-bold text-white">
              Employer Dashboard
            </h1>

            <p className="text-gray-400 mt-3 text-lg">
              Manage jobs, applicants and hiring workflow
            </p>

          </div>

          <button
            onClick={() => navigate("/post-job")}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-white font-semibold"
          >
            Post New Job
          </button>

        </div>

        {/* STATS */}

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-12">

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">

            <p className="text-gray-400">
              Total Jobs
            </p>

            <h1 className="text-5xl font-bold text-white mt-4">
              {jobs.length}
            </h1>

          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">

            <p className="text-gray-400">
              Total Applications
            </p>

            <h1 className="text-5xl font-bold text-white mt-4">
              {applications.length}
            </h1>

          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">

            <p className="text-gray-400">
              Active Jobs
            </p>

            <h1 className="text-5xl font-bold text-green-400 mt-4">
              {jobs.length}
            </h1>

          </div>

        </div>

        {/* RECENT JOBS */}

        <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8 mt-12">

          <div>

            <h2 className="text-3xl font-bold text-white">
              Recent Job Posts
            </h2>

            <p className="text-gray-400 mt-2">
              Manage your active job openings
            </p>

          </div>

          {jobs.length === 0 ? (

            <div className="text-center py-10 text-gray-400">
              No Jobs Posted Yet
            </div>

          ) : (

            <div className="grid lg:grid-cols-2 gap-6 mt-10">

              {jobs.map((job) => {

                const applicantCount =
                  applications.filter(
                    (app) => app.jobId === job.id
                  ).length;

                return (

                  <div
                    key={job.id}
                    className="bg-[#020817] border border-[#1e293b] rounded-3xl p-8"
                  >

                    <div className="flex justify-between items-start flex-wrap gap-4">

                      <div>

                        <h3 className="text-2xl font-bold text-white">
                          {job.title}
                        </h3>

                        <p className="text-gray-400 mt-2">
                          {job.company}
                        </p>

                        <p className="text-gray-500 mt-1">
                          📍 {job.location}
                        </p>

                      </div>

                      <span className="bg-green-600/20 text-green-400 px-4 py-2 rounded-xl">
                        ₹{job.salary}
                      </span>

                    </div>

                    <div className="mt-8">

                      <p className="text-gray-400">
                        Applicants
                      </p>

                      <h2 className="text-4xl font-bold text-white mt-2">
                        {applicantCount}
                      </h2>

                    </div>

                    <div className="flex gap-4 mt-8">

                      <button
                        onClick={() =>
                          navigate("/applicants")
                        }
                        className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-xl text-white"
                      >
                        View Applicants
                      </button>

                      <button
                        onClick={() =>
                          navigate("/manage-jobs")
                        }
                        className="flex-1 border border-[#1e293b] hover:bg-[#1e293b] py-3 rounded-xl text-white"
                      >
                        Manage
                      </button>

                    </div>

                  </div>

                );
              })}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default EmployerDashboard;