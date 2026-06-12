import {
  FaReact,
  FaJava,
  FaServer,
  FaPalette,
  FaChartBar,
} from "react-icons/fa";

function Categories() {
  const categories = [
    {
      name: "Frontend Developer",
      icon: <FaReact className="text-3xl text-blue-500" />,
    },
    {
      name: "Backend Developer",
      icon: <FaServer className="text-3xl text-green-500" />,
    },
    {
      name: "UI/UX Designer",
      icon: <FaPalette className="text-3xl text-pink-500" />,
    },
    {
      name: "Java Developer",
      icon: <FaJava className="text-3xl text-orange-500" />,
    },
    {
      name: "React Developer",
      icon: <FaReact className="text-3xl text-cyan-500" />,
    },
    {
      name: "Data Analyst",
      icon: <FaChartBar className="text-3xl text-yellow-500" />,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-white">
          Popular Categories
        </h1>

        <button className="text-blue-500 hover:text-blue-400">
          View All
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {categories.map((item) => (
          <div
            key={item.name}
            className="bg-[#0f172a] border border-[#1e293b] p-8 rounded-3xl hover:border-blue-500 transition cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-600/20 rounded-2xl mb-6 flex items-center justify-center">
              {item.icon}
            </div>

            <h2 className="text-2xl font-semibold text-white">
              {item.name}
            </h2>

            <p className="text-gray-400 mt-3">
              120+ jobs available
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;