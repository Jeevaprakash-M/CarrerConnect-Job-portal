import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub
} from "react-icons/fa"

function Footer() {

  return (

    <footer className="border-t border-[#1e293b] bg-[#020817]">

      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-4 gap-12">

        <div>

          <h1 className="text-3xl font-bold text-white">

            Career<span className="text-blue-500">Connect</span>

          </h1>

          <p className="text-gray-400 mt-5 leading-8">

            Connecting talented people with the best companies.

          </p>

          <div className="flex gap-4 mt-6">

            <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex justify-center items-center text-white cursor-pointer hover:bg-blue-600">

              <FaFacebook />

            </div>

            <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex justify-center items-center text-white cursor-pointer hover:bg-blue-600">

              <FaInstagram />

            </div>

            <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex justify-center items-center text-white cursor-pointer hover:bg-blue-600">

              <FaLinkedin />

            </div>

            <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex justify-center items-center text-white cursor-pointer hover:bg-blue-600">

              <FaGithub />

            </div>

          </div>

        </div>

        <div>

          <h2 className="text-white text-xl font-semibold">
            For Job Seekers
          </h2>

          <div className="flex flex-col gap-4 mt-6 text-gray-400">

            <p>Browse Jobs</p>
            <p>Saved Jobs</p>
            <p>Applications</p>
            <p>Career Tips</p>

          </div>

        </div>

        <div>

          <h2 className="text-white text-xl font-semibold">
            For Employers
          </h2>

          <div className="flex flex-col gap-4 mt-6 text-gray-400">

            <p>Post Jobs</p>
            <p>Manage Jobs</p>
            <p>Employer Verification</p>
            <p>Pricing</p>

          </div>

        </div>

        <div>

          <h2 className="text-white text-xl font-semibold">
            Newsletter
          </h2>

          <p className="text-gray-400 mt-6">

            Get latest job updates.

          </p>

          <div className="flex gap-3 mt-6">

            <input
              type="email"
              placeholder="Enter email"
              className="flex-1 bg-[#0f172a] border border-[#1e293b] rounded-xl px-4 py-3 text-white outline-none"
            />

            <button className="bg-blue-600 hover:bg-blue-700 px-5 rounded-xl text-white">

              Join

            </button>

          </div>

        </div>

      </div>

      <div className="border-t border-[#1e293b] py-6 text-center text-gray-500">

        © 2026 CareerConnect. All rights reserved.

      </div>

    </footer>

  )

}

export default Footer