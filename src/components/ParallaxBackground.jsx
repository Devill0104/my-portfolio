// import { useTransform } from 'motion/react'
// import { motion, useScroll, useSpring } from 'framer-motion'
// import React, { use } from 'react'

// const ParallaxBackground = () => {

//   const {scrollYProgress} = useScroll()
//   const springy = useSpring(scrollYProgress, {damping: 30})
//   //args - input range second (progress from 0 to 50) , op -range (0to 40%)
//   const mountain3Y = useTransform(springy, [0,0.5], ["0%", "70%"])
//   const planetsX = useTransform(springy, [0,0.5], ["0%", "-20%"])
//   const mountain2Y = useTransform(springy, [0,0.5], ["0%", "30%"])
//   const mountain1Y = useTransform(springy, [0,0.5], ["0%", "70%"])
//   return (
//     <section className='absolute inset-0 bg-black/40'>
//         <div className='relative h-screen overflow-y-hidden'>
//           <div className='absolute inset-0 w-full h-screen -z-50 '
//                style={{backgroundImage: "url(/assets/sky.jpg",
//                        backgroundPosition: 'bottom',
//                         backgroundSize: 'cover',
//                }}/>
//           <motion.div className='absolute inset-0  -z-40 '
//                 style={{backgroundImage: "url(/assets/mountain-3.png",
//                        backgroundPosition: 'bottom',
//                         backgroundSize: 'cover',
//                         y: mountain3Y
//                }}/>
//           <motion.div className='absolute inset-0  -z-30 '
//                 style={{backgroundImage: "url(/assets/planets.png",
//                        backgroundPosition: 'bottom',
//                         backgroundSize: 'cover',
//                         x: planetsX
//                }}/>
//           <motion.div className='absolute inset-0  -z-20 '
//                 style={{backgroundImage: "url(/assets/mountain-2.png",
//                        backgroundPosition: 'bottom',
//                         backgroundSize: 'cover',
//                         y: mountain2Y
//                }}/>
//           <motion.div className='absolute inset-0  -z-10 '
//                 style={{backgroundImage: "url(/assets/mountain-1.png",
//                        backgroundPosition: 'bottom',
//                         backgroundSize: 'cover',
//                         y: mountain1Y
//                }}/>

//         </div>
        
//     </section>
//   )
// }

// export default ParallaxBackground

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import '../index.css'

const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll()

  // Smoothed scroll for mouse wheel + scrollbar
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 250, damping: 35, mass: 0.5 })

  const mountain3Y = useTransform(smoothScroll, [0, 0.5], ["0%", "70%"])
  const planetsX   = useTransform(smoothScroll, [0, 0.5], ["0%", "-20%"])
  const mountain2Y = useTransform(smoothScroll, [0, 0.5], ["0%", "30%"])
  const mountain1Y = useTransform(smoothScroll, [0, 0.5], ["0%", "70%"])

  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-hidden">
        <img src="/assets/sky.jpg" alt="Sky"
          className="absolute inset-0 w-full h-full object-cover -z-50" loading="eager" fetchpriority="high" />

        <motion.img src="/assets/mountain-3.png" alt="Mountain 3"
          className="absolute inset-0 w-full h-full object-cover -z-40 will-change-transform"
          style={{ y: mountain3Y }} loading="eager" fetchpriority="high" />

        <motion.img src="/assets/planets.png" alt="Planets"
          className="absolute inset-0 w-full h-full object-cover -z-30 will-change-transform"
          style={{ x: planetsX }} loading="eager" fetchpriority="high" />

        <motion.img src="/assets/mountain-2.png" alt="Mountain 2"
          className="absolute inset-0 w-full h-full object-cover -z-20 will-change-transform"
          style={{ y: mountain2Y }} loading="eager" fetchpriority="high" />

        <motion.img src="/assets/mountain-1.png" alt="Mountain 1"
          className="absolute inset-0 w-full h-full object-cover -z-10 will-change-transform"
          style={{ y: mountain1Y }} loading="eager" fetchpriority="high" />
      </div>
    </section>
  )
}

export default ParallaxBackground
