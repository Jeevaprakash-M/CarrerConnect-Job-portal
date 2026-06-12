import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {

  // DEMO USERS

  if (
    email === "job@gmail.com" &&
    password === "123456"
  ) {

    localStorage.setItem("role", "jobseeker")

    navigate("/dashboard")

  }

  else if (
    email === "employer@gmail.com" &&
    password === "123456"
  ) {

    localStorage.setItem("role", "employer")

    navigate("/employer")

  }

  else if (
    email === "admin@gmail.com" &&
    password === "123456"
  ) {

    localStorage.setItem("role", "admin")

    navigate("/admin")

  }

  else {

    alert("Invalid Email or Password")

  }

}
  return (

    <div className="min-h-screen bg-[#020817] flex justify-center items-center px-6">

      <div className="w-full max-w-md bg-[#0f172a] border border-[#1e293b] rounded-[32px] p-10">

        {/* HEADER */}

        <div className="text-center">

          <h1 className="text-4xl font-bold text-white">

            Welcome Back

          </h1>

          <p className="text-gray-400 mt-4">

            Login to continue your journey

          </p>

        </div>

        {/* FORM */}

        <div className="space-y-6 mt-10">

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl text-white text-lg font-semibold"
          >

            Login

          </button>

        </div>

      </div>

    </div>

  )

}

export default Login