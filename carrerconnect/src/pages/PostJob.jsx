import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PostJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    type: "Full Time",
    skills: "",
    description: "",
    requirements: "",
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handlePostJob = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/jobs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(job),
        }
      );

      if (response.ok) {
        alert("Job Posted Successfully");

        setJob({
          title: "",
          company: "",
          location: "",
          salary: "",
          experience: "",
          type: "Full Time",
          skills: "",
          description: "",
          requirements: "",
        });

        navigate("/manage-jobs");
      } else {
        alert("Failed to post job");
      }
    } catch (error) {
      console.error(error);
      alert("Backend not running");
    }
  };

  return (
    <div className="min-h-screen bg-[#020817] px-6 py-16">
      <div className="max-w-5xl mx-auto bg-[#0f172a] border border-[#1e293b] rounded-3xl p-10">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white">
            Post New Job
          </h1>

          <p className="text-gray-400 mt-4">
            Create a professional job opening
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <input
            type="text"
            name="title"
            value={job.title}
            onChange={handleChange}
            placeholder="Job Title"
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <input
            type="text"
            name="company"
            value={job.company}
            onChange={handleChange}
            placeholder="Company Name"
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <input
            type="text"
            name="location"
            value={job.location}
            onChange={handleChange}
            placeholder="Location"
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <input
            type="text"
            name="salary"
            value={job.salary}
            onChange={handleChange}
            placeholder="Salary"
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <input
            type="text"
            name="experience"
            value={job.experience}
            onChange={handleChange}
            placeholder="Experience Required"
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <select
            name="type"
            value={job.type}
            onChange={handleChange}
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          >
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Remote</option>
            <option>Hybrid</option>
          </select>
        </div>

        <div className="mt-6">
          <input
            type="text"
            name="skills"
            value={job.skills}
            onChange={handleChange}
            placeholder="Skills (React, Java, SQL)"
            className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />
        </div>

        <div className="mt-6">
          <textarea
            rows="6"
            name="description"
            value={job.description}
            onChange={handleChange}
            placeholder="Job Description"
            className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />
        </div>

        <div className="mt-6">
          <textarea
            rows="6"
            name="requirements"
            value={job.requirements}
            onChange={handleChange}
            placeholder="Job Requirements"
            className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />
        </div>

        <div className="flex gap-5 mt-10">
          <button
            onClick={handlePostJob}
            className="flex-1 bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl text-white font-semibold"
          >
            Publish Job
          </button>

          <button
            onClick={() => navigate("/employer")}
            className="flex-1 border border-[#1e293b] hover:bg-[#1e293b] py-4 rounded-2xl text-white font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default PostJob;