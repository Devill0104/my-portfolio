import React, { useState } from 'react'
import { motion } from 'motion/react'

function Navigation() {
  return (
    <ul className='nav-ul flex gap-6'>
      <li className='nav-li'>
        <a href="#home" className='nav-link text-lg font-semibold hover:text-white transition-colors'>
          Home
        </a>
      </li>
      <li className='nav-li'>
        <a href="#about" className='nav-link text-lg font-semibold hover:text-white transition-colors'>
          About
        </a>
      </li>
      <li className='nav-li'>
        <a href="#projects" className='nav-link text-lg font-semibold hover:text-white transition-colors'>
          Projects
        </a>
      </li>
      <li className='nav-li'>
        <a href="#contact" className='nav-link text-lg font-semibold hover:text-white transition-colors'>
          Contact
        </a>
      </li>
    </ul>
  )
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='fixed inset-x-0 z-20 w-[90%] mx-auto mt-4 backdrop-blur-lg bg-primary/40 rounded-2xl shadow-lg'>
      <div className='mx-auto c-space max-w-6xl'>
        <div className='flex items-center justify-between py-3 sm:py-4'>
          {/* Logo / Brand */}
          <a href="/" className='text-2xl font-bold tracking-wide text-neutral-300 hover:text-white transition-colors'>
            Aditya
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='flex cursor-pointer text-neutral-300 hover:text-white focus:outline-none sm:hidden'
          >
            <img
              src={isOpen ? "../assets/close.svg" : "../assets/menu.svg"}
              alt=""
              className='w-7 h-7'
            />
          </button>

          {/* Desktop navigation */}
          <nav className='hidden sm:flex'>
            <Navigation />
          </nav>
        </div>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <motion.div
          className='block overflow-hidden text-center sm:hidden'
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <nav className='pb-4'>
            <Navigation />
          </nav>
        </motion.div>
      )}
    </div>
  )
}

export default Navbar
