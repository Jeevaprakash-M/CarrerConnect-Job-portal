import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";
import Sidebar from "../components/Sidebar";

function SavedJobs() {

  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);

  // 🔥 AUTO LOAD FROM LOCALSTORAGE
  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("savedJobs")) || [];
    setSavedJobs(data);
  }, []);

  const removeJob = (id) => {
    const updated = savedJobs.filter((job) => job.id !== id);

    setSavedJobs(updated);

    localStorage.setItem("savedJobs", JSON.stringify(updated));
  };

  return (
    <div className="flex bg-[#020817] min-h-screen pt-28">

      <Sidebar role="jobseeker" />

      <div className="flex-1 ml-72 p-10">

        <h1 className="text-5xl font-bold text-white">
          Saved Jobs
        </h1>

        <div className="grid lg:grid-cols-2 gap-6 mt-10">

          {savedJobs.length === 0 ? (
            <p className="text-gray-400">No saved jobs</p>
          ) : (

            savedJobs.map((job) => (
              <div
                key={job.id}
                className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8"
              >

                <h2 className="text-2xl font-bold text-white">
                  {job.role}
                </h2>

                <p className="text-blue-400 mt-2">
                  {job.company}
                </p>

                <p className="text-gray-400 mt-4">
                  {job.location}
                </p>

                <p className="text-green-400 mt-4">
                  {job.salary}
                </p>

                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() =>
                      navigate(`/job-details/${job.id}`)
                    }
                    className="flex-1 bg-blue-600 py-3 rounded-xl text-white"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => removeJob(job.id)}
                    className="flex-1 bg-red-600 py-3 rounded-xl text-white"
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))

          )}

        </div>

      </div>
    </div>
  );
}

export default SavedJobs;