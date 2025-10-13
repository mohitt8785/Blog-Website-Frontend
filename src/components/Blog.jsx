import React from 'react'
import { Link } from 'react-router-dom'
import { backend_Url } from '../utils/constants'
import { UserTokenContext } from '../App'
import { useContext } from 'react'

function Blog({ data, onDelete }) {
  const {userToken} = useContext(UserTokenContext)
  return (
    <div className="bg-white rounded-xl shadow-xl flex flex-col justify-between w-full sm:w-[320px] min-h-[420px] transition-transform hover:-translate-y-2 hover:shadow-amber-400">
      <Link to={`/blog/${data._id}`}>
        <img
          src={`${backend_Url}${data.image}`}
          alt="blog image"
          className="w-full h-44 object-cover rounded-t-xl"
        />
        <div className="p-5 flex flex-col flex-1">
          <h2 className="text-xl font-bold text-amber-900 mb-2 line-clamp-2">{data.title}</h2>
          <p className="text-amber-700 text-base mb-4 line-clamp-3">{data.description}</p>
        </div>
      </Link>
     {userToken && (
  <div className="px-5 pb-5 flex justify-end">
    <button
      onClick={() => onDelete(data._id)}
      className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow"
    >
      Delete Blog
    </button>
  </div>
)}
    </div>
  )
}

export default Blog