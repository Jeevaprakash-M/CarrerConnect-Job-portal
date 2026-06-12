import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Companies from "../components/Companies"
import Categories from "../components/Categories"
import FeaturedJobs from "../components/FeaturedJobs"
import Testimonials from "../components/Testimonials"
import Footer from "../components/Footer"

function Home() {

  return (

    <div className="min-h-screen bg-[#020817]">

      <Navbar />

      <Hero />
      <FeaturedJobs />

      <Companies />

      <Categories />
      <Testimonials />
<Footer />

    </div>

  )

}

export default Home