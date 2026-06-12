import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function MyApplications() {

  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = () => {
    axios
      .get("http://localhost:8080/api/applications")
      .then((response) => {
        setApplications(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching applications:", error);
        setApplications([]);
      });
  };

  const filteredApplications = applications.filter((item) =>
    item.jobTitle?.toLowerCase().includes(search.toLowerCase()) ||
    item.company?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex bg-[#020817] min-h-screen pt-24">

      <Sidebar role="jobseeker" />

      <div className="flex-1 ml-72 p-6 md:p-10">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row justify-between gap-5">

          <div>
            <h1 className="text-5xl font-bold text-white">
              My Applications
            </h1>

            <p className="text-gray-400 mt-3">
              Track your applied jobs
            </p>
          </div>

          <input
            type="text"
            placeholder="Search Job or Company"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#0f172a] border border-[#1e293b] rounded-2xl px-5 py-3 text-white outline-none"
          />
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">
            <p className="text-gray-400">Total Applications</p>
            <h2 className="text-4xl font-bold text-white mt-3">
              {applications.length}
            </h2>
          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">
            <p className="text-gray-400">Applied</p>
            <h2 className="text-4xl font-bold text-blue-400 mt-3">
              {applications.filter(i => i.status === "Applied").length}
            </h2>
          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">
            <p className="text-gray-400">Companies</p>
            <h2 className="text-4xl font-bold text-green-400 mt-3">
              {new Set(applications.map(i => i.company)).size}
            </h2>
          </div>

        </div>

        {/* TABLE */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8 mt-10">

          <div className="overflow-x-auto">

            <table className="w-full min-w-[800px]">

              <thead>
                <tr className="border-b border-[#1e293b] text-left text-gray-400">
                  <th className="pb-5">Job Title</th>
                  <th className="pb-5">Company</th>
                  <th className="pb-5">Applied Date</th>
                  <th className="pb-5">Status</th>
                </tr>
              </thead>

              <tbody>

                {filteredApplications.length > 0 ? (

                  filteredApplications.map((item) => (
                    <tr key={item.id} className="border-b border-[#1e293b]">

                      <td className="py-6 text-white font-medium">
                        {item.jobTitle}
                      </td>

                      <td className="py-6 text-gray-300">
                        {item.company}
                      </td>

                      <td className="py-6 text-gray-400">
                        {item.appliedDate?.slice(0, 10)}
                      </td>

                      <td className="py-6">
                        <span className="px-4 py-2 rounded-xl text-sm bg-blue-600/20 text-blue-400">
                          {item.status}
                        </span>
                      </td>

                    </tr>
                  ))

                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-gray-400 py-10">
                      No Applications Found
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
  );
}

export default MyApplications;