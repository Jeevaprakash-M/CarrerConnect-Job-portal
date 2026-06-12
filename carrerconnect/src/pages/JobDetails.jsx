import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/jobs/${id}`)
      .then((response) => {
        setJob(response.data);
      })
      .catch((error) => {
        console.error("Error fetching job:", error);
      });
  }, [id]);

  const applyJob = () => {
    if (!job) {
      alert("Job not loaded");
      return;
    }

    const application = {
      applicantName: "Jeeva Prakash",
      email: "jeeva@gmail.com",
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      status: "Applied",
      appliedDate: new Date().toLocaleDateString(),
    };

    axios
      .post(
        "http://localhost:8080/api/applications",
        application
      )
      .then((response) => {
        console.log(response.data);
        alert("Application Submitted Successfully");
      })
      .catch((error) => {
        console.error("Application Error:", error);
        alert("Failed to Apply");
      });
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-[#020817] flex items-center justify-center text-white text-2xl">
        Loading Job Details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020817] p-10">
      <div className="max-w-5xl mx-auto bg-[#0f172a] border border-[#1e293b] rounded-3xl p-10">

        <h1 className="text-5xl font-bold text-white">
          {job.title}
        </h1>

        <h2 className="text-blue-400 text-2xl mt-4">
          {job.company}
        </h2>

        <div className="mt-8 space-y-4 text-lg">

          <p className="text-gray-300">
            📍 Location: {job.location}
          </p>

          <p className="text-gray-300">
            💼 Job Type: {job.type}
          </p>

          <p className="text-green-400 font-bold">
            💰 Salary: ₹{job.salary}
          </p>

          {job.experience && (
            <p className="text-gray-300">
              🧑‍💻 Experience: {job.experience}
            </p>
          )}

          {job.skills && (
            <div>
              <h3 className="text-white font-semibold text-xl mt-6">
                Skills Required
              </h3>

              <p className="text-gray-400 mt-2">
                {job.skills}
              </p>
            </div>
          )}

          {job.description && (
            <div>
              <h3 className="text-white font-semibold text-xl mt-6">
                Job Description
              </h3>

              <p className="text-gray-400 mt-2">
                {job.description}
              </p>
            </div>
          )}

          {job.requirements && (
            <div>
              <h3 className="text-white font-semibold text-xl mt-6">
                Requirements
              </h3>

              <p className="text-gray-400 mt-2">
                {job.requirements}
              </p>
            </div>
          )}

        </div>

        <button
          onClick={applyJob}
          className="mt-10 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-white font-semibold transition duration-300"
        >
          Apply Now
        </button>

      </div>
    </div>
  );
}

export default JobDetails;