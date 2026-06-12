import { useState, useEffect } from "react";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
} from "react-icons/fa";

function EmployerApplicants() {
  const [search, setSearch] = useState("");
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = () => {
    axios
      .get("http://localhost:8080/api/applications")
      .then((response) => {
        setApplicants(response.data);
      })
      .catch((error) => {
        console.error("Error fetching applicants:", error);
      });
  };

  const handleShortlist = async (id) => {
    try {
      const applicant = applicants.find(
        (item) => item.id === id
      );

      const updatedApplicant = {
        ...applicant,
        status: "Shortlisted",
      };

      await axios.put(
        `http://localhost:8080/api/applications/${id}`,
        updatedApplicant
      );

      alert("Applicant Shortlisted");

      fetchApplicants();

    } catch (error) {
      console.error(error);
      alert("Failed to Update");
    }
  };

  const handleReject = async (id) => {
    try {
      const applicant = applicants.find(
        (item) => item.id === id
      );

      const updatedApplicant = {
        ...applicant,
        status: "Rejected",
      };

      await axios.put(
        `http://localhost:8080/api/applications/${id}`,
        updatedApplicant
      );

      alert("Applicant Rejected");

      fetchApplicants();

    } catch (error) {
      console.error(error);
      alert("Failed to Update");
    }
  };

  const filteredApplicants = applicants.filter(
    (applicant) =>
      applicant.applicantName
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      applicant.jobTitle
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      applicant.company
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#020817] px-6 py-16">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <div>

            <h1 className="text-5xl font-bold text-white">
              Job Applicants
            </h1>

            <p className="text-gray-400 mt-3">
              Manage applicants for your jobs
            </p>

          </div>

          <div className="relative w-full md:w-96">

            <FaSearch className="absolute left-4 top-4 text-gray-500" />

            <input
              type="text"
              placeholder="Search Applicant..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full pl-12 bg-[#0f172a] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
            />

          </div>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-12">

          {filteredApplicants.length > 0 ? (

            filteredApplicants.map((applicant) => (

              <div
                key={applicant.id}
                className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8"
              >

                <div className="flex justify-between items-start">

                  <div className="flex items-center gap-4">

                    <div className="bg-blue-600/20 p-4 rounded-2xl">
                      <FaUser className="text-blue-500 text-2xl" />
                    </div>

                    <div>

                      <h2 className="text-xl font-bold text-white">
                        {applicant.applicantName}
                      </h2>

                      <p className="text-gray-400">
                        {applicant.jobTitle}
                      </p>

                    </div>

                  </div>

                  <span
                    className={`px-3 py-1 rounded-xl text-sm ${
                      applicant.status === "Shortlisted"
                        ? "bg-green-600/20 text-green-400"
                        : applicant.status === "Rejected"
                        ? "bg-red-600/20 text-red-400"
                        : "bg-yellow-600/20 text-yellow-400"
                    }`}
                  >
                    {applicant.status}
                  </span>

                </div>

                <div className="mt-8 space-y-4">

                  <div className="flex items-center gap-3 text-gray-400">
                    <FaEnvelope />
                    <p>{applicant.email}</p>
                  </div>

                  <div>
                    <p className="text-gray-400">
                      Company
                    </p>

                    <p className="text-white mt-2">
                      {applicant.company}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">
                      Applied Date
                    </p>

                    <p className="text-white mt-2">
                      {applicant.appliedDate}
                    </p>
                  </div>

                </div>

                <div className="flex gap-4 mt-8">

                  <button
                    onClick={() =>
                      handleShortlist(applicant.id)
                    }
                    className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded-xl text-white flex items-center justify-center gap-2"
                  >
                    <FaCheckCircle />
                    Shortlist
                  </button>

                  <button
                    onClick={() =>
                      handleReject(applicant.id)
                    }
                    className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl text-white flex items-center justify-center gap-2"
                  >
                    <FaTimesCircle />
                    Reject
                  </button>

                </div>

              </div>
            ))

          ) : (

            <div className="text-white text-xl">
              No Applicants Found
            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default EmployerApplicants;