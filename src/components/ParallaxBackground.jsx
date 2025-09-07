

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
