import Sidebar from "../components/Sidebar";
import { useState, useEffect } from "react";
import axios from "axios";
import { FaMapMarkerAlt, FaBriefcase, FaBookmark } from "react-icons/fa";
import { useNavigate, useSearchParams } from "react-router-dom";

function Jobs() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [searchTitle, setSearchTitle] = useState(
    searchParams.get("title") || ""
  );

  const [searchLocation, setSearchLocation] = useState(
    searchParams.get("location") || ""
  );

  const [jobType, setJobType] = useState("All Types");
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/jobs")
      .then((response) => setJobs(response.data))
      .catch((error) => console.error(error));
  }, []);

  const saveJob = (job) => {
    const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    const exists = savedJobs.find((item) => item.id === job.id);

    if (!exists) {
      savedJobs.push(job);
      localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
      alert("Job Saved Successfully");
    } else {
      alert("Job Already Saved");
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const titleMatch = job.title
      ?.toLowerCase()
      .includes(searchTitle.toLowerCase());

    const locationMatch = job.location
      ?.toLowerCase()
      .includes(searchLocation.toLowerCase());

    const typeMatch =
      jobType === "All Types" || job.type === jobType;

    return titleMatch && locationMatch && typeMatch;
  });

  return (
    <div className="flex bg-[#020817] min-h-screen">

      {/* SIDEBAR (ONLY NAVIGATION) */}
      <Sidebar role="jobseeker" />

      {/* MAIN CONTENT (NO TOP NAVBAR) */}
      <div className="flex-1 ml-72 p-10">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">
            Find Your Dream Job
          </h1>

          <p className="text-gray-400 mt-2">
            {filteredJobs.length} Jobs Available
          </p>
        </div>

        {/* FILTERS */}
        <div className="grid lg:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search Job Title"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
            className="bg-[#0f172a] border border-[#1e293b] rounded-2xl px-5 py-4 text-white"
          />

          <input
            type="text"
            placeholder="Search Location"
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            className="bg-[#0f172a] border border-[#1e293b] rounded-2xl px-5 py-4 text-white"
          />

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="bg-[#0f172a] border border-[#1e293b] rounded-2xl px-5 py-4 text-white"
          >
            <option>All Types</option>
            <option>Full Time</option>
            <option>Remote</option>
            <option>Hybrid</option>
          </select>
        </div>

        {/* JOB LIST */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-12">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8"
            >
              <div className="flex justify-between">
                <span className="text-blue-400">{job.type}</span>
                <FaBriefcase className="text-blue-500" />
              </div>

              <h2 className="text-2xl font-bold text-white mt-5">
                {job.title}
              </h2>

              <p className="text-blue-400 mt-2">{job.company}</p>

              <div className="flex items-center gap-2 text-gray-400 mt-4">
                <FaMapMarkerAlt />
                {job.location}
              </div>

              <h3 className="text-green-400 mt-4">
                ₹{job.salary}
              </h3>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => navigate(`/job-details/${job.id}`)}
                  className="flex-1 bg-blue-600 py-3 rounded-xl text-white"
                >
                  Apply Now
                </button>

                <button
                  onClick={() => saveJob(job)}
                  className="flex-1 bg-[#1e293b] py-3 rounded-xl text-white flex justify-center items-center gap-2"
                >
                  <FaBookmark />
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Jobs;