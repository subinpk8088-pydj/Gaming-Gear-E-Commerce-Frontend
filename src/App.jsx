import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import FeaturedRig from './components/FeaturedRig'
import WhyProRig from './components/WhyProRig'
import Streamers from './components/Streamers'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FeaturedRig />
        <WhyProRig />
        <Streamers />
      </main>
      <Footer />
    </>
  )
}
