import { useState } from 'react'
import Hero from './sections/Hero'
import Navbar from './sections/Navbar'
import Projects from './sections/Projects'
import About from './sections/About'
import Timelines from './sections/Timelines'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='conatainer mx-auto max-w-7xl '>
      <Navbar/>
      <Hero/>
      <About/>
      <Projects/>
      <Timelines/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
