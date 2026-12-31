import Business from '../components/Business.jsx'
import Community from '../components/Community.jsx'
import Contact from '../components/Contact.jsx'
import Hero from '../components/Hero.jsx'
import Statement from '../components/Statement.jsx'
import Story from '../components/Story.jsx'
import Work from '../components/Work.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Work />
      <Story />
      <Community />
      <Business />
      <Contact />
    </>
  )
}
