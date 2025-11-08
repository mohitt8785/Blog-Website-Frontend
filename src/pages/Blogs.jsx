import React, { useState, useEffect } from 'react'
import Blog from '../components/Blog'
import axios from 'axios'
import { backend_Url } from '../utils/constants'

const Blogs = () => {
  const [blogs, setBlogs] = useState([])
  const [alert, setAlert] = useState("")

  useEffect(() => {
    axios.get(`${backend_Url}/api/v1/blogs`, { withCredentials: true })
      .then(response => setBlogs(response.data.blogs))
      .catch(err => console.log(err))
  }, [])

  // Backend + Frontend delete
  const handleDeleteBlog = async (id) => {
    try {
      const response = await axios.delete(`${backend_Url}/api/v1/blogs/${id}`, { withCredentials: true })
      console.log(response)
      setBlogs(prev => prev.filter(blog => blog._id !== id))
      setAlert("Blog Deleted Successfully !")
      setTimeout(() => setAlert(""), 2000)
    } catch (err) {
      console.log(err)
      setAlert("Failed to delete blog.")
      setTimeout(() => setAlert(""), 5000)
    }
  }

  return (
    <>
      {alert && (
        <div className='fixed top-6 left-1/2 -translate-x-1/2 bg-amber-600 text-white px-6 py-3 rounded-lg z-50 transition'>
          {alert}
        </div>
      )}
      <section className="flex flex-wrap justify-center items-stretch gap-8 py-20 bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300 min-h-[84vh]">
        {blogs.length === 0 ? (
          <div className="w-full text-center py-20">
            <p className="text-2xl text-amber-700 font-semibold">No blogs found.</p>
          </div>
        ) : (
          blogs.map(blog => (
            <Blog key={blog._id} data={blog} onDelete={handleDeleteBlog} />
          ))
        )}
      </section>
    </>
  )
}

export default Blogs