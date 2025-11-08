import React, { useState, useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { UserTokenContext } from '../App'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { backend_Url } from '../utils/constants'
import logo from '../assets/images/logo.jpeg'

export const Header = () => {
  const { userToken, setUserToken } = useContext(UserTokenContext)
  const token = userToken // use context as source of truth
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleLogout() {
    axios.get(`${backend_Url}/api/v1/user/logout`, { withCredentials: true })
      .then(response => {
        setUserToken("")
        localStorage.removeItem("userToken")
        navigate("/")
      })
      .catch(err => {
        console.log(err)
      })
  }

  const linkBase = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-semibold transition duration-150 ${isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'}`

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-gray-900 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <img src={logo} alt="logo" className="w-12 h-12 rounded-full border-2 border-amber-500 shadow" />
              <span className="text-xl sm:text-2xl font-bold tracking-wide text-amber-400">Blog Website</span>
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              <NavLink to="/" className={linkBase}>Home</NavLink>
              <NavLink to="/blogs" className={linkBase}>Blogs</NavLink>
              <NavLink to="/addblog" className={linkBase}>Add Blog</NavLink>

              {token ? (
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition shadow"
                >
                  Logout
                </button>
              ) : (
                <NavLink to="/login" className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold transition shadow">
                  Login
                </NavLink>
              )}
            </nav>

            {/* Mobile hamburger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMenuOpen(prev => !prev)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                className="p-2 rounded-md text-amber-300 hover:text-white hover:bg-amber-700/20 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {menuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div className={`md:hidden transition-max-h duration-300 ease-in-out overflow-hidden ${menuOpen ? 'max-h-80' : 'max-h-0'}`}>
          <div className="px-4 pb-4 pt-2 space-y-2 bg-gray-900">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block ${isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'} px-4 py-2 rounded-lg font-semibold`}>Home</NavLink>
            <NavLink to="/blogs" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block ${isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'} px-4 py-2 rounded-lg font-semibold`}>Blogs</NavLink>
            <NavLink to="/addblog" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block ${isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'} px-4 py-2 rounded-lg font-semibold`}>Add Blog</NavLink>

            <div className="pt-2 border-t border-gray-800">
              {token ? (
                <button
                  onClick={() => { setMenuOpen(false); handleLogout(); }}
                  className="w-full text-left px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition"
                >
                  Logout
                </button>
              ) : (
                <NavLink to="/login" onClick={() => setMenuOpen(false)} className="block px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-center">
                  Login
                </NavLink>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* spacer so content not hidden behind fixed header */}
      <div className="h-20"></div>
    </>
  )
}