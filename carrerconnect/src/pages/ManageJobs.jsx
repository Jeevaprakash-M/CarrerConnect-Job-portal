import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaBriefcase } from "react-icons/fa";
import Sidebar from "../components/Sidebar";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/jobs"
      );

      const data = await response.json();

      setJobs(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const deleteJob = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(
        `http://localhost:8080/api/jobs/${id}`,
        {
          method: "DELETE",
        }
      );

      alert("Job Deleted Successfully");

      fetchJobs();
    } catch (error) {
      console.log(error);
    }
  };

  const editJob = async (job) => {
    const newTitle = prompt(
      "Edit Job Title",
      job.title
    );

    if (!newTitle) return;

    const updatedJob = {
      ...job,
      title: newTitle,
    };

    try {
      await fetch(
        `http://localhost:8080/api/jobs/${job.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedJob),
        }
      );

      alert("Job Updated Successfully");

      fetchJobs();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex bg-[#020817] min-h-screen pt-28">

      <Sidebar role="employer" />

      <div className="flex-1 ml-72 p-10">

        <div className="flex justify-between items-center flex-wrap gap-5">

          <div>
            <h1 className="text-5xl font-bold text-white">
              Manage Jobs
            </h1>

            <p className="text-gray-400 mt-3">
              View, edit and delete posted jobs
            </p>
          </div>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">

            <p className="text-gray-400">
              Total Jobs
            </p>

            <h2 className="text-4xl font-bold text-white mt-3">
              {jobs.length}
            </h2>

          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">

            <p className="text-gray-400">
              Active Jobs
            </p>

            <h2 className="text-4xl font-bold text-green-400 mt-3">
              {jobs.length}
            </h2>

          </div>

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6">

            <p className="text-gray-400">
              Applications
            </p>

            <h2 className="text-4xl font-bold text-blue-400 mt-3">
              --
            </h2>

          </div>

        </div>

        {/* Jobs */}

        {loading ? (

          <div className="text-white text-center mt-20 text-2xl">
            Loading Jobs...
          </div>

        ) : jobs.length === 0 ? (

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-10 mt-10 text-center">

            <FaBriefcase className="text-5xl text-gray-500 mx-auto" />

            <h2 className="text-2xl text-white mt-5">
              No Jobs Posted Yet
            </h2>

          </div>

        ) : (

          <div className="grid lg:grid-cols-2 gap-6 mt-10">

            {jobs.map((job) => (

              <div
                key={job.id}
                className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8"
              >

                <h2 className="text-2xl font-bold text-white">
                  {job.title}
                </h2>

                <p className="text-blue-400 mt-2">
                  {job.company}
                </p>

                <p className="text-gray-400 mt-3">
                  📍 {job.location}
                </p>

                <p className="text-purple-400 mt-2">
                  💼 {job.type}
                </p>

                <p className="text-green-400 mt-2 font-semibold">
                  💰 ₹{job.salary}
                </p>

                {job.description && (
                  <p className="text-gray-500 mt-4 line-clamp-2">
                    {job.description}
                  </p>
                )}

                <div className="flex gap-4 mt-8">

                  <button
                    onClick={() => editJob(job)}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700 py-3 rounded-xl text-white flex justify-center items-center gap-2"
                  >
                    <FaEdit />
                    Edit
                  </button>

                  <button
                    onClick={() => deleteJob(job.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl text-white flex justify-center items-center gap-2"
                  >
                    <FaTrash />
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default ManageJobs;