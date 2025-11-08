import React, { useState } from 'react'
import { backend_Url } from "../utils/constants.js"
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Register = () => {

  const userData = {
    fullname: "",
    username: "",
    email: "",
    password: ""
  }

  const [userDetails, setUserDetails] = useState(userData);
  const [loading, setLoading] = useState(false);

  let navigator = useNavigate()


  function setValues(event) {
    let { name, value } = event.target
    setUserDetails((previous) => ({ ...previous, [name]: value }));
  }

  async function handleFormSubmit(event) {
    event.preventDefault();

    console.log(userDetails) // preserved as requested
    setLoading(true)

    try {
      const response = await axios.post(`${backend_Url}/api/v1/user/register`, userDetails)
      console.log(response.data)
      // navigate to login on successful registration
      navigator("/login")
    } catch (error) {
      console.log(error?.response?.data || error)
      // minimal user feedback
      alert(error?.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  function resetForm() {
    setUserDetails(userData);
  }

  // console.log(userDetails)

  function handleLogin() {
  navigator("/login")
  }

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">Register</h2>
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-amber-800 font-semibold mb-2">Full Name</label>
              <input
                type="text"
                name="fullname"
                value={userDetails.fullname}
                onChange={setValues}
                required
                className="w-full bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-amber-800 font-semibold mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={userDetails.username}
                onChange={setValues}
                required
                className="w-full bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Enter your username"
              />
            </div>
            <div>
              <label className="block text-amber-800 font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={userDetails.email}
                onChange={setValues}
                required
                className="w-full bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-amber-800 font-semibold mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={userDetails.password}
                onChange={setValues}
                required
                className="w-full bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Enter your password"
              />
            </div>
            <div className="flex gap-3 mt-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200 shadow-md w-full disabled:opacity-60"
              >
                {loading ? "Registering..." : "Register"}
              </button>
              <button
                type="reset"
                onClick={resetForm}
                className="bg-white border border-amber-600 text-amber-700 font-bold py-2 px-6 rounded-lg hover:bg-amber-100 transition duration-200 shadow-md w-full"
              >
                Reset
              </button>
            </div>
          </form>
          <div className="mt-6 text-center">
            <button
              onClick={() => navigator("/login")}
              className="text-amber-700 hover:underline font-medium"
            >
              Login Here
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register