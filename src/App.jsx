import { createContext, useState, useEffect, useMemo } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"

// Layout Components
import Layout from "./layout/Layout"

// Pages Components
import Home from "./pages/Home"
import About from "./pages/About"
import Blogs from "./pages/Blogs"
import Contact from "./pages/Contact"
import SingleBlog from "./pages/SingleBlog"
import AddBlog from "./pages/AddBlog"

// Auth Components
import Register from "./auth/Register"
import Login from "./auth/Login"

export const UserTokenContext = createContext()

function App() {
  const [userToken, setUserToken] = useState(() => localStorage.getItem("userToken") || "")
  console.log(userToken)

  useEffect(() => {
    if (userToken) localStorage.setItem("userToken", userToken)
    else localStorage.removeItem("userToken")
  }, [userToken])

  // memoize context value to prevent extra re-renders
  const contextValue = useMemo(() => ({ userToken, setUserToken }), [userToken])

  return (
    <UserTokenContext.Provider value={contextValue}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="contact" element={<Contact />} />
            <Route path="blog/:id" element={<SingleBlog />} />
            <Route path="addblog" element={<AddBlog />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </UserTokenContext.Provider>
  )
}

export default App
