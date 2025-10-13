import React from 'react'
import { NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { UserTokenContext } from '../App'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { backend_Url } from '../utils/constants'

export const Header = () => {

  const { userToken, setUserToken } = useContext(UserTokenContext)
  const token = localStorage.getItem("accessToken")
  const navigate = useNavigate()

  function handleLogout() {
    axios.get(`${backend_Url}/api/v1/user/logout`, { withCredentials: true })
      .then(response => {
        setUserToken("")
        localStorage.removeItem("accessToken")
        navigate("/")

      })
      .catch(err => {
        console.log(err)
      })
  }

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center h-[80px] bg-gray-900 text-white px-12 shadow-2xl">
        <div className="flex items-center gap-4">
          <img src="src/assets/images/logo.jpeg" alt="logo" className="w-14 h-14 rounded-full border-2 border-amber-500 shadow" />
          <span className="text-2xl font-bold tracking-wide text-amber-400">Blog Website</span>
        </div>
        <nav>
          <ul className="flex items-center gap-8 text-lg">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-semibold transition ${
                    isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blogs"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-semibold transition ${
                    isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'
                  }`
                }
              >
                Blogs
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/addblog"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-semibold transition ${
                    isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'
                  }`
                }
              >
                Add Blog
              </NavLink>
            </li>
            {/* <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-semibold transition ${
                    isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-500 hover:text-white'
                  }`
                }
              >
                Contact
              </NavLink>
            </li> */}
            {token ? (
              <li>
                <button
                  onClick={handleLogout}
                  className="px-6 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition shadow"
                >
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <NavLink
                  to="/login"
                  className="px-6 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold transition shadow"
                >
                  Login
                </NavLink>
              </li>
            )}
          </ul>
        </nav>
      </header>
      {/* Add padding-top to main content so it doesn't hide behind fixed header */}
      <div className="h-[80px]"></div>
    </>
  )
}