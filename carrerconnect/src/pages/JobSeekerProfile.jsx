import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function JobSeekerProfile() {

  const navigate = useNavigate();

  const handleSave = () => {
    alert("Profile Saved Successfully");
    navigate("/dashboard");
  };

  return (

    <div className="flex bg-[#020817] min-h-screen">

      {/* SIDEBAR */}
      <Sidebar role="jobseeker" />

      {/* MAIN CONTENT */}
      <div className="flex-1 ml-72 p-10 flex justify-center">

        <div className="w-full max-w-5xl bg-[#0f172a] border border-[#1e293b] rounded-[32px] p-10">

          {/* HEADER */}
          <div className="text-center">

            <h1 className="text-5xl font-bold text-white">
              Complete Your Profile
            </h1>

            <p className="text-gray-400 mt-4 text-lg">
              Build a strong profile and get hired faster
            </p>

          </div>

          {/* FORM */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="Location"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="Skills (React, Java, SQL)"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="Experience (2 Years)"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="Education"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="Current Company"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="Expected Salary"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="LinkedIn Profile"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
            />

            <input
              type="text"
              placeholder="GitHub / Portfolio URL"
              className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none md:col-span-2"
            />

          </div>

          {/* ABOUT */}
          <textarea
            rows="5"
            placeholder="About Yourself"
            className="w-full mt-6 bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white placeholder-gray-500 outline-none"
          ></textarea>

          {/* FILE UPLOADS */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div>

              <label className="text-gray-300 block mb-3">
                Upload Resume
              </label>

              <input
                type="file"
                className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-gray-400"
              />

            </div>

            <div>

              <label className="text-gray-300 block mb-3">
                Upload Profile Image
              </label>

              <input
                type="file"
                className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-gray-400"
              />

            </div>

          </div>

          {/* SAVE BUTTON */}
          <button
            onClick={handleSave}
            className="w-full mt-10 bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl text-white text-lg font-semibold transition duration-300"
          >
            Save Profile
          </button>

        </div>

      </div>

    </div>
  );
}

export default JobSeekerProfile;