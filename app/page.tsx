// Import the About component
import About from '@/components/About'

// Import the Contact component
import Contact from '@/components/Contact'

// Import the Experience component
import Experience from '@/components/Experience'

// Import the Hero component
import Hero from '@/components/Hero'

// Import the Projects component
import Projects from '@/components/Projects'

// Import the Stats component
import Stats from '@/components/Stats'

// Create the homepage component
export default function Home() {

  // Return all homepage sections
  return (
    <>
      <Hero />       {/* Introduction section */}
      <Stats />      {/* Statistics section */}
      <About />      {/* About me section */}
      <Projects />   {/* Projects section */}
      <Experience /> {/* Education and experience */}
      <Contact />    {/* Contact section */}
    </>
  )
}