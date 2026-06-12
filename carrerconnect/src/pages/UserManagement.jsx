import { useState } from "react"
import { FaTrash, FaUserShield } from "react-icons/fa"
import Sidebar from "../components/Sidebar"

function UserManagement() {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Jeeva",
      email: "jeeva@gmail.com",
      role: "Job Seeker",
      status: "Active"
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@gmail.com",
      role: "Employer",
      status: "Active"
    },
    {
      id: 3,
      name: "Admin User",
      email: "admin@gmail.com",
      role: "Admin",
      status: "Active"
    }
  ])

  const blockUser = (id) => {

    const updatedUsers = users.map((user) =>
      user.id === id
        ? {
            ...user,
            status:
              user.status === "Blocked"
                ? "Active"
                : "Blocked"
          }
        : user
    )

    setUsers(updatedUsers)
  }

  const deleteUser = (id) => {

    const updatedUsers = users.filter(
      (user) => user.id !== id
    )

    setUsers(updatedUsers)
  }

  return (

    <div className="flex bg-[#020817] min-h-screen pt-28">

      <Sidebar role="admin" />

      <div className="flex-1 ml-72 p-10">

        <h1 className="text-5xl font-bold text-white">
          User Management
        </h1>

        <p className="text-gray-400 mt-3">
          Total Users: {users.length}
        </p>

        <div className="mt-10 space-y-6">

          {users.map((user) => (

            <div
              key={user.id}
              className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-6 flex justify-between items-center flex-wrap gap-4"
            >

              <div>

                <h2 className="text-xl font-bold text-white">
                  {user.name}
                </h2>

                <p className="text-gray-400">
                  {user.email}
                </p>

                <p className="text-blue-400 mt-2">
                  {user.role}
                </p>

                <span
                  className={`inline-block mt-3 px-3 py-1 rounded-xl text-sm
                  ${
                    user.status === "Blocked"
                      ? "bg-red-600/20 text-red-400"
                      : "bg-green-600/20 text-green-400"
                  }`}
                >
                  {user.status}
                </span>

              </div>

              <div className="flex gap-4">

                <button
                  onClick={() => blockUser(user.id)}
                  className="bg-yellow-600 hover:bg-yellow-700 px-5 py-3 rounded-xl text-white flex items-center gap-2"
                >
                  <FaUserShield />
                  {user.status === "Blocked"
                    ? "Unblock"
                    : "Block"}
                </button>

                <button
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl text-white flex items-center gap-2"
                >
                  <FaTrash />
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  )
}

export default UserManagement