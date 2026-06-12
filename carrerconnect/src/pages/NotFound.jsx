import { Link } from "react-router-dom"

function NotFound() {

  return (

    <div className="min-h-screen bg-[#020817] flex items-center justify-center px-6">

      <div className="text-center">

        <h1 className="text-8xl font-bold text-blue-500">
          404
        </h1>

        <h2 className="text-4xl font-bold text-white mt-6">
          Page Not Found
        </h2>

        <p className="text-gray-400 mt-4">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl text-white font-semibold transition duration-300"
        >
          Go Home
        </Link>

      </div>

    </div>

  )

}

export default NotFound