import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedVideo from './components/FeaturedVideo'
import Gallery from './components/Gallery'
import Projects from './components/Projects'
import About from './components/About'
import ToolsWorkflow from './components/ToolsWorkflow'
import ProcessSection from './components/ProcessSection'
import Footer from './components/Footer'
import Loader from './components/Loader'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Loader isLoading={isLoading} />
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <FeaturedVideo />
          <Gallery />
          <Projects />
          <About />
          <ToolsWorkflow />
          <ProcessSection />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
