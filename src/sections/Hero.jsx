
import HeroText from '../components/HeroText'
import '../index.css';
import ParallaxBackground from '../components/ParallaxBackground'
const Hero = () => {
  return (
    <section id='home' className='flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space'>
        <HeroText/>
        <ParallaxBackground/>
        {/* <div className='ml-20 '>
          <img src="/banner.jpg" alt=""  className='himg'/>
        </div> */}
    </section> 
  )
}

export default Hero