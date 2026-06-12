import {
  FaStar
} from "react-icons/fa"

function Testimonials() {

  const reviews = [

    {
      name: "Rahul Sharma",
      role: "Frontend Developer",
      review: "CareerConnect helped me get my dream job quickly and easily."
    },

    {
      name: "Priya Verma",
      role: "UI/UX Designer",
      review: "The platform UI is amazing and job applications are simple."
    },

    {
      name: "Arun Kumar",
      role: "Java Developer",
      review: "I found many verified companies and real opportunities."
    }

  ]

  return (

    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="text-center">

        <h1 className="text-5xl font-bold text-white">

          What Users Say

        </h1>

        <p className="text-gray-400 mt-5">

          Trusted by thousands of job seekers

        </p>

      </div>

      <div className="grid lg:grid-cols-3 gap-8 mt-16">

        {reviews.map((item, index) => (

          <div
            key={index}
            className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-8 hover:border-blue-500 transition"
          >

            <div className="flex gap-1 text-yellow-400">

              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />

            </div>

            <p className="text-gray-300 leading-8 mt-6">

              "{item.review}"

            </p>

            <div className="mt-8">

              <h2 className="text-white text-xl font-semibold">

                {item.name}

              </h2>

              <p className="text-blue-500 mt-1">

                {item.role}

              </p>

            </div>

          </div>

        ))}

      </div>

    </section>

  )

}

export default Testimonials