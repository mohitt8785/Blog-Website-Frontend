import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { backend_Url } from '../utils/constants'
import { useContext } from 'react'
import { UserTokenContext } from '../App'


const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { userToken, setUserToken } = useContext(UserTokenContext);

  let navigate = useNavigate()


  function handleRegister() {
    navigate("/register")
  }


  function handleFormSubmit(event) {
    event.preventDefault();

    // console.log(email, password)

    let loginDetails = {
      email: email,
      password: password
    }

    axios.post(`${backend_Url}/api/v1/user/login`, loginDetails, { withCredentials: true })
      .then((response) => {
        if (response.data.accessToken) {
          console.log(response)
          setUserToken(response.data.accessToken)

          localStorage.setItem("accessToken", response.data.accessToken)
          navigate("/")
        }
        else {
          console.log(response.data.message)
        }
      })
      .catch((error) => console.log(error))
  }

  function resetForm() {
    setEmail("")
    setPassword("")
  }

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">Login</h2>
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-amber-800 font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Enter your password"
              />
              </div>
            <div className="flex gap-3 mt-2">
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200 shadow-md w-full"
              >
                Login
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
              onClick={handleRegister}
              className="text-amber-700 hover:underline font-medium"
            >
              Register Here
            </button>
          </div>
        </div>
      </div>
    </>
  )
  
}

export default Login