import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { backend_Url } from '../utils/constants';
import parse from 'html-react-parser';

const SingleBlog = () => {

  let { id } = useParams();
  console.log(id)
  const [blogData, setBlogData] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getBlogData()
  }, [])

  function getBlogData() {
    setIsLoading(true)
    axios.get(`${backend_Url}/api/v1/blogs/${id}`, { withCredentials: true })
      .then(response => {
        setBlogData(response.data.blog)
        setIsLoading(false)
      })
      .catch(err => console.log(err))
  }

  return (
    <>
      {
        isLoading ? (
          <h1 className="text-3xl text-center text-amber-700 font-bold py-12">Loading...</h1>
        ) : (
          <main className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8 my-12">
            <img
              src={`${backend_Url}${blogData.image}`}
              alt="blog image"
              className="w-full h-64 object-cover rounded-lg mb-6 shadow"
            />
            <h1 className="text-4xl font-extrabold text-amber-900 mb-4">{blogData.title}</h1>
            <p className="text-lg text-amber-700 mb-6">{blogData.description}</p>
            <div className="prose prose-lg max-w-none text-black">
              {parse(blogData.content)}
            </div>
          </main>
        )
      }
    </>
  )
}

export default SingleBlog