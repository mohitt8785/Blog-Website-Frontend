// import React from 'react'

// const Footer = () => {
//   return (
//     <>
//       <footer className='flex justify-around items-center h-[60px] bg-gray-900 text-white text-[20px]'>
//         <p>Blog Website</p>
//         <p>Copyright &copy; 2025</p>
//       </footer>
//     </>
//   )
// }

// export default Footer

import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-gray-900 text-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
          {/* Brand */}
          <div className='text-center md:text-left'>
            <h3 className='text-xl font-bold'>BlogVerse</h3>
            <p className='text-gray-300 text-sm mt-1'>
              Share your stories with the world
            </p>
          </div>

          {/* Quick Links */}
          <div className='flex space-x-6'>
            <Link to="/" className='text-gray-300 hover:text-white transition-colors duration-200 text-sm'>
              Home
            </Link>
            <Link to="/blogs" className='text-gray-300 hover:text-white transition-colors duration-200 text-sm'>
              Blogs
            </Link>
            <Link to="/about" className='text-gray-300 hover:text-white transition-colors duration-200 text-sm'>
              About
            </Link>
            <Link to="/contact" className='text-gray-300 hover:text-white transition-colors duration-200 text-sm'>
              Contact
            </Link>
          </div>

          {/* Copyright */}
          <div className='text-gray-300 text-sm'>
            <p>&copy; {currentYear} BlogVerse. All rights reserved.</p>
          </div>
        </div>

        {/* Social Links */}
        <div className='flex justify-center space-x-4 mt-6 pt-6 border-t border-gray-700'>
          {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
            <a
              key={social}
              href="#"
              className='text-gray-400 hover:text-white transition-colors duration-200'
              aria-label={social}
            >
              <span className='text-sm'>{social}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer