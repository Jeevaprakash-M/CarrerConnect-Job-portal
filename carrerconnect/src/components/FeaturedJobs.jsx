import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaGoogle,
  FaMicrosoft,
  FaAmazon,
} from "react-icons/fa";

import { HiOutlineBookmark } from "react-icons/hi";

function FeaturedJobs() {
  const [selectedJob, setSelectedJob] = useState(null);

  const jobs = [
    {
      id: 1,
      company: "Google",
      role: "Frontend Developer",
      location: "Chennai, India",
      salary: "₹12LPA - ₹18LPA",
      type: "Full Time",
      icon: <FaGoogle className="text-4xl text-white" />,
    },
    {
      id: 2,
      company: "Microsoft",
      role: "Backend Developer",
      location: "Bangalore, India",
      salary: "₹15LPA - ₹22LPA",
      type: "Remote",
      icon: <FaMicrosoft className="text-4xl text-white" />,
    },
    {
      id: 3,
      company: "Amazon",
      role: "Java Developer",
      location: "Hyderabad, India",
      salary: "₹10LPA - ₹16LPA",
      type: "Hybrid",
      icon: <FaAmazon className="text-4xl text-white" />,
    },
  ];

  useEffect(() => {
    setSelectedJob(null);
  }, []);

  const saveJob = (job) => {
    const savedJobs =
      JSON.parse(localStorage.getItem("savedJobs")) || [];

    const exists = savedJobs.some((item) => item.id === job.id);

    if (!exists) {
      localStorage.setItem(
        "savedJobs",
        JSON.stringify([...savedJobs, job])
      );
      alert("Job Saved Successfully");
    } else {
      alert("Job Already Saved");
    }
  };

  const applyJob = (job) => {
    axios
      .post("http://localhost:8080/api/applications", {
        jobTitle: job.role,
        company: job.company,
        location: job.location,
        salary: job.salary,
        type: job.type,
        appliedDate: new Date().toISOString(),
        status: "Applied",
      })
      .then(() => {
        alert("Application submitted successfully!");
        setSelectedJob(null);
      })
      .catch(() => {
        alert("Failed to apply");
      });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      
      {/* Heading */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Featured Jobs
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Discover exciting opportunities from top companies and
          apply for your dream job today.
        </p>
      </div>

      {/* Job Cards */}
      <div className="grid lg:grid-cols-3 gap-8">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6"
          >
            <div className="flex justify-between">
              <div className="w-16 h-16 bg-[#020817] flex items-center justify-center rounded-2xl">
                {job.icon}
              </div>

              <HiOutlineBookmark
                className="text-gray-400 text-2xl cursor-pointer hover:text-blue-500"
                onClick={() => saveJob(job)}
              />
            </div>

            <h2 className="text-2xl font-bold text-white mt-6">
              {job.role}
            </h2>

            <p className="text-blue-400 mt-2">{job.company}</p>

            <p className="text-gray-400 mt-4">{job.location}</p>

            <div className="flex justify-between mt-6">
              <span className="text-blue-400">{job.type}</span>
              <span className="text-green-400">{job.salary}</span>
            </div>

            <button
              onClick={() => setSelectedJob(job)}
              className="w-full mt-8 bg-blue-600 hover:bg-blue-700 py-3 rounded-xl text-white font-semibold"
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedJob?.id && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#0f172a] w-[90%] max-w-2xl p-8 rounded-3xl border border-[#1e293b] relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-5 text-white text-2xl"
            >
              ✕
            </button>

            <h2 className="text-3xl font-bold text-white">
              {selectedJob.role}
            </h2>

            <p className="text-blue-400 mt-2">
              {selectedJob.company}
            </p>

            <p className="text-gray-400 mt-4">
              {selectedJob.location}
            </p>

            <p className="text-green-400 mt-4">
              {selectedJob.salary}
            </p>

            <button
              onClick={() => applyJob(selectedJob)}
              className="w-full mt-8 bg-green-600 hover:bg-green-700 py-3 rounded-xl text-white font-semibold"
            >
              Confirm Apply
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default FeaturedJobs;