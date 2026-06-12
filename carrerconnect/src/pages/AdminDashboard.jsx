import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  const navigate = useNavigate();

  const [jobsCount, setJobsCount] = useState(0);
  const [applicationsCount, setApplicationsCount] = useState(0);

  const [employers, setEmployers] = useState([
    {
      id: 1,
      company: "Google",
      email: "google@gmail.com",
      status: "Pending",
    },
    {
      id: 2,
      company: "Microsoft",
      email: "microsoft@gmail.com",
      status: "Pending",
    },
    {
      id: 3,
      company: "Amazon",
      email: "amazon@gmail.com",
      status: "Approved",
    },
  ]);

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

      setJobsCount(jobsResponse.data.length);
      setApplicationsCount(
        applicationsResponse.data.length
      );
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const approveEmployer = (id) => {
    const updatedEmployers = employers.map((employer) =>
      employer.id === id
        ? { ...employer, status: "Approved" }
        : employer
    );

    setEmployers(updatedEmployers);
  };

  const rejectEmployer = (id) => {
    const updatedEmployers = employers.map((employer) =>
      employer.id === id
        ? { ...employer, status: "Rejected" }
        : employer
    );

    setEmployers(updatedEmployers);
  };

  const pendingCount = employers.filter(
    (e) => e.status === "Pending"
  ).length;

  const approvedCount = employers.filter(
    (e) => e.status === "Approved"
  ).length;

  const rejectedCount = employers.filter(
    (e) => e.status === "Rejected"
  ).length;

  return (
    <div className="flex bg-[#020817] min-h-screen pt-24">

      <Sidebar role="admin" />

      <div className="flex-1 ml-72 p-10">

        <div className="flex justify-between items-center flex-wrap gap-5">

          <div>

            <h1 className="text-5xl font-bold text-white">
              Admin Dashboard
            </h1>

            <p className="text-gray-400 mt-3 text-lg">
              Manage employers, jobs, users and platform security
            </p>

          </div>

          <button
            onClick={() => navigate("/admin-approval")}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-white font-semibold"
          >
            Employer Requests
          </button>

        </div>

        {/* ANALYTICS */}

        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-6 mt-12">

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">
            <p className="text-gray-400">Total Jobs</p>
            <h1 className="text-5xl font-bold text-white mt-5">
              {jobsCount}
            </h1>
          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">
            <p className="text-gray-400">Applications</p>
            <h1 className="text-5xl font-bold text-white mt-5">
              {applicationsCount}
            </h1>
          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">
            <p className="text-gray-400">Pending</p>
            <h1 className="text-5xl font-bold text-yellow-400 mt-5">
              {pendingCount}
            </h1>
          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">
            <p className="text-gray-400">Approved</p>
            <h1 className="text-5xl font-bold text-green-400 mt-5">
              {approvedCount}
            </h1>
          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8">
            <p className="text-gray-400">Rejected</p>
            <h1 className="text-5xl font-bold text-red-400 mt-5">
              {rejectedCount}
            </h1>
          </div>

        </div>

        {/* EMPLOYER VERIFICATION */}

        <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8 mt-12">

          <div className="flex justify-between items-center flex-wrap gap-5">

            <div>

              <h2 className="text-3xl font-bold text-white">
                Employer Verification
              </h2>

              <p className="text-gray-400 mt-2">
                Approve trusted companies and reject fake recruiters
              </p>

            </div>

          </div>

          <div className="overflow-x-auto mt-10">

            <table className="w-full">

              <thead>

                <tr className="border-b border-[#1e293b] text-gray-400">

                  <th className="text-left pb-5">Company</th>
                  <th className="text-left pb-5">Email</th>
                  <th className="text-left pb-5">Status</th>
                  <th className="text-left pb-5">Actions</th>

                </tr>

              </thead>

              <tbody>

                {employers.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b border-[#1e293b]"
                  >

                    <td className="py-6 text-white">
                      {item.company}
                    </td>

                    <td className="py-6 text-gray-400">
                      {item.email}
                    </td>

                    <td className="py-6">

                      <span
                        className={`px-4 py-2 rounded-xl ${
                          item.status === "Approved"
                            ? "bg-green-600/20 text-green-400"
                            : item.status === "Rejected"
                            ? "bg-red-600/20 text-red-400"
                            : "bg-yellow-600/20 text-yellow-400"
                        }`}
                      >
                        {item.status}
                      </span>

                    </td>

                    <td className="py-6">

                      <div className="flex gap-3">

                        <button
                          onClick={() =>
                            approveEmployer(item.id)
                          }
                          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl text-white"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            rejectEmployer(item.id)
                          }
                          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl text-white"
                        >
                          Reject
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;