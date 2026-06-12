function Companies() {

  return (

    <section className="max-w-7xl mx-auto px-6 py-10">

      <p className="text-center text-gray-400 uppercase tracking-widest">

        Trusted By Top Companies

      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">

        {["Google", "Microsoft", "Amazon", "Netflix"].map((company) => (

          <div
            key={company}
            className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-8 text-center text-white text-xl font-semibold hover:border-blue-500 transition"
          >

            {company}

          </div>

        ))}

      </div>

    </section>

  )

}

export default Companies