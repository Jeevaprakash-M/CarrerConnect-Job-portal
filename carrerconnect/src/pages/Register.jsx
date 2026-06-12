import { useState } from "react"
import { useNavigate } from "react-router-dom"

import {
  FaUserTie,
  FaUserGraduate,
  FaEye,
  FaEyeSlash
} from "react-icons/fa"

function Register() {

  const navigate = useNavigate()

  const [role, setRole] = useState("Job Seeker")

  const [showPassword, setShowPassword] = useState(false)

  const handleContinue = () => {

    if (role === "Employer") {

      navigate("/employer-verification")

    }

    else {

      navigate("/jobseeker-profile")

    }

  }

  return (

    <div className="min-h-screen bg-[#020817] flex justify-center items-center px-6 py-20">

      <div className="w-full max-w-2xl bg-[#0f172a] border border-[#1e293b] rounded-[32px] p-10 shadow-2xl">

        {/* HEADER */}

        <div className="text-center">

          <h1 className="text-5xl font-bold text-white">

            Create Account

          </h1>

          <p className="text-gray-400 mt-4 text-lg">

            Join CareerConnect and build your future

          </p>

        </div>

        {/* ROLE SELECTION */}

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          {/* JOB SEEKER */}

          <div
            onClick={() => setRole("Job Seeker")}
            className={`cursor-pointer border rounded-3xl p-6 transition duration-300 ${role === "Job Seeker"
                ? "border-blue-500 bg-blue-500/10"
                : "border-[#1e293b] hover:border-blue-500"
              }`}
          >

            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex justify-center items-center text-white text-2xl">

              <FaUserGraduate />

            </div>

            <h2 className="text-2xl font-bold text-white mt-6">

              Job Seeker

            </h2>

            <p className="text-gray-400 mt-3 leading-7">

              Search jobs, upload resume, and apply to companies.

            </p>

          </div>

          {/* EMPLOYER */}

          <div
            onClick={() => setRole("Employer")}
            className={`cursor-pointer border rounded-3xl p-6 transition duration-300 ${role === "Employer"
                ? "border-blue-500 bg-blue-500/10"
                : "border-[#1e293b] hover:border-blue-500"
              }`}
          >

            <div className="w-16 h-16 rounded-2xl bg-purple-600 flex justify-center items-center text-white text-2xl">

              <FaUserTie />

            </div>

            <h2 className="text-2xl font-bold text-white mt-6">

              Employer

            </h2>

            <p className="text-gray-400 mt-3 leading-7">

              Post jobs, manage applicants, and hire top talent.

            </p>

          </div>

        </div>

        {/* FORM */}

        <div className="space-y-6 mt-12">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-[#020817] border border-[#1e293b] px-5 py-4 rounded-2xl text-white outline-none focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-[#020817] border border-[#1e293b] px-5 py-4 rounded-2xl text-white outline-none focus:border-blue-500"
          />

          {/* PASSWORD */}

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-[#020817] border border-[#1e293b] px-5 py-4 rounded-2xl text-white outline-none focus:border-blue-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"
            >

              {showPassword ? <FaEyeSlash /> : <FaEye />}

            </button>

          </div>

          {/* CONFIRM PASSWORD */}

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full bg-[#020817] border border-[#1e293b] px-5 py-4 rounded-2xl text-white outline-none focus:border-blue-500"
          />

          {/* CONTINUE BUTTON */}

          <button
            onClick={handleContinue}
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl text-white text-lg font-semibold transition duration-300"
          >

            Continue as {role}

          </button>

        </div>

        {/* LOGIN */}

        <p className="text-center text-gray-400 mt-10">

          Already have an account?

          <span
            onClick={() => navigate("/login")}
            className="text-blue-500 ml-2 cursor-pointer hover:underline"
          >

            Login

          </span>

        </p>

      </div>

    </div>

  )

}

export default Register