import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Hero() {

  const navigate = useNavigate()

  const [jobTitle, setJobTitle] = useState("")
  const [location, setLocation] = useState("")

  const handleSearch = () => {

    navigate(
      `/jobs?title=${jobTitle}&location=${location}`
    )

  }

  return (

    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}

        <div>

          <p className="text-blue-500 font-semibold mb-5">
            #1 Job Portal Platform
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">

            Find The

            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent block">
              Perfect Job
            </span>

            For Your Future

          </h1>

          <p className="text-gray-400 text-lg leading-8 mt-8 max-w-2xl">

            Discover thousands of jobs from top companies.
            Build your career with CareerConnect and get hired faster.

          </p>

          {/* STATS */}

          <div className="flex gap-10 mt-10">

            <div>
              <h1 className="text-3xl font-bold text-white">
                10K+
              </h1>
              <p className="text-gray-400 mt-2">
                Jobs
              </p>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">
                5K+
              </h1>
              <p className="text-gray-400 mt-2">
                Companies
              </p>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">
                50K+
              </h1>
              <p className="text-gray-400 mt-2">
                Users
              </p>
            </div>

          </div>

          {/* SEARCH BAR */}

          <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-4 mt-12 w-full max-w-4xl">

            <div className="flex flex-col lg:flex-row gap-4 w-full">

              <input
                type="text"
                placeholder="Job title or keyword"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full lg:flex-1 bg-[#020817] rounded-2xl px-5 py-4 text-white outline-none"
              />

              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full lg:flex-1 bg-[#020817] rounded-2xl px-5 py-4 text-white outline-none"
              />

              <button
                onClick={handleSearch}
                className="w-full lg:w-auto bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-white font-semibold transition duration-300"
              >

                Search

              </button>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="flex justify-center relative">

          <div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"></div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt=""
            className="relative z-10 w-full max-w-md"
          />

        </div>

      </div>

    </section>

  )

}

export default Hero