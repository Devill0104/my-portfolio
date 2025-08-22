import React from 'react'
import {FlipWords} from './FlipWords'
import { motion } from 'motion/react'
const HeroText = () => {
    const words = ["secure", "modern", "scalable"];
    const variants = {
        hidden: {opacity: 0},
        visible: {opacity: 1}
    }
  return (
    <div className='z-10 mt-20 text-center flex justify-center md:mt-40 md:text-left rounded-3xl bg-clip-text'>
        {/* Desktopview */}
        <div className='flex-col hidden md:flex c-space'>
            <motion.h1 className='text-4xl font-medium'
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8,delay: 0.5 }}
            >
                Hi, i am Aditya
            </motion.h1>
            <div className='flex flex-col items-start'>
                <motion.p className='text-5xl font-medium text-neutral-300'
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.8,delay: 0.8 }}
                >A Developer <br/> Dedicated to Crafting</motion.p>
            </div>
            <motion.div
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8,delay: 1.1 }}
            >
                <FlipWords words={words} className="font-black text-white text-8xl"/>
            </motion.div>
            <motion.p className='text-4xl font-medium text-neutral-300'
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8,delay: 1.4 }}
            >Web Solutions</motion.p>

        </div>
        
        {/* Mobile view */}
        <div className='flex flex-col space-6 md:hidden'>
            <motion.p className='text-4xl font-medium'
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8,delay: 0.5 }}
            >Hi i am Aditya</motion.p>
            <div>
                <motion.p className='text-5xl font-black text-neutral-300 '
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.8,delay: 0.8 }}
                >Building</motion.p>
                <motion.div
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.8,delay: 1.1 }}
                >
                    <FlipWords 
                        words={words}
                        className="text-7xl font-bold text-white"
                    />
                </motion.div>
                <motion.p className='text-4xl font-black text-neutral-300'
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.8,delay: 1.14 }}
                >Web Applications</motion.p>
            </div>

        </div>
    </div>
  )
}

export default HeroText