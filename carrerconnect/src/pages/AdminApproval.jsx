import { useState } from "react";
import {
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";

function AdminApproval() {
  const [employers, setEmployers] = useState([
    {
      id: 1,
      company: "TechNova Solutions",
      email: "hr@technova.com",
      phone: "+91 9876543210",
      status: "Pending",
    },
    {
      id: 2,
      company: "Skyline Digital",
      email: "careers@skyline.com",
      phone: "+91 9123456780",
      status: "Pending",
    },
    {
      id: 3,
      company: "FutureSoft",
      email: "jobs@futuresoft.com",
      phone: "+91 9988776655",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, status) => {
    const updatedEmployers = employers.map((employer) =>
      employer.id === id
        ? { ...employer, status }
        : employer
    );

    setEmployers(updatedEmployers);

    alert(`Employer ${status} Successfully`);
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

        <div className="max-w-7xl mx-auto">

          <div className="text-center">

            <h1 className="text-5xl font-bold text-white">
              Employer Verification
            </h1>

            <p className="text-gray-400 mt-4 text-lg">
              Approve trusted employers and reject fake recruiters
            </p>

          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-3 gap-6 mt-12">

            <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">

              <p className="text-gray-400">
                Pending Requests
              </p>

              <h2 className="text-4xl font-bold text-yellow-400 mt-3">
                {pendingCount}
              </h2>

            </div>

            <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">

              <p className="text-gray-400">
                Approved
              </p>

              <h2 className="text-4xl font-bold text-green-400 mt-3">
                {approvedCount}
              </h2>

            </div>

            <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">

              <p className="text-gray-400">
                Rejected
              </p>

              <h2 className="text-4xl font-bold text-red-400 mt-3">
                {rejectedCount}
              </h2>

            </div>

          </div>

          {/* EMPLOYERS */}

          <div className="grid lg:grid-cols-3 gap-8 mt-14">

            {employers.map((employer) => (

              <div
                key={employer.id}
                className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8"
              >

                <div className="flex items-center gap-4">

                  <div className="bg-blue-600/20 p-4 rounded-2xl">
                    <FaBuilding className="text-blue-500 text-2xl" />
                  </div>

                  <div>

                    <h2 className="text-2xl font-bold text-white">
                      {employer.company}
                    </h2>

                    <span
                      className={`px-3 py-1 rounded-xl text-sm ${
                        employer.status === "Approved"
                          ? "bg-green-600/20 text-green-400"
                          : employer.status === "Rejected"
                          ? "bg-red-600/20 text-red-400"
                          : "bg-yellow-600/20 text-yellow-400"
                      }`}
                    >
                      {employer.status}
                    </span>

                  </div>

                </div>

                <div className="mt-8 space-y-5">

                  <div className="flex items-center gap-4 text-gray-400">
                    <FaEnvelope />
                    <p>{employer.email}</p>
                  </div>

                  <div className="flex items-center gap-4 text-gray-400">
                    <FaPhone />
                    <p>{employer.phone}</p>
                  </div>

                </div>

                <button
                  className="w-full mt-8 border border-[#1e293b] hover:bg-[#1e293b] py-4 rounded-2xl text-white"
                >
                  View Documents
                </button>

                <div className="flex gap-4 mt-8">

                  <button
                    onClick={() =>
                      updateStatus(
                        employer.id,
                        "Approved"
                      )
                    }
                    className="flex-1 bg-green-600 hover:bg-green-700 py-4 rounded-2xl text-white flex items-center justify-center gap-2"
                  >
                    <FaCheckCircle />
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(
                        employer.id,
                        "Rejected"
                      )
                    }
                    className="flex-1 bg-red-600 hover:bg-red-700 py-4 rounded-2xl text-white flex items-center justify-center gap-2"
                  >
                    <FaTimesCircle />
                    Reject
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminApproval;