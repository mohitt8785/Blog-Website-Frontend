import React, { useState, useRef, useMemo } from 'react'
import JoditEditor from 'jodit-react';
import { backend_Url } from '../utils/constants.js';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'

const AddBlog = () => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [content, setContent] = useState("")
    const [image, setImage] = useState()
     const [alert, setAlert] = useState("")

    const editor = useRef(null);
    const config = useMemo(() => ({
        readonly: false,
    }),
        []
    );

    function handleBlogSubmit() {

        let blogData = new FormData()

        blogData.append("title", title);
        blogData.append("description", description);
        blogData.append("content", content);
        blogData.append("image", image);
        console.log(blogData)

        axios.post(`${backend_Url}/api/v1/blogs/addblog`, blogData, { withCredentials: true })
            .then(response => {
                setAlert("Blog added successfully!")
                setTitle("")
                setDescription("")
                setContent("")
                setImage(null)
                setTimeout(() => setAlert(""), 2000)
            })
            .catch(error => {
                console.log(error)
                 setAlert("Failed to add blog.")
                setTimeout(() => setAlert(""), 2000)
            })
    }

    return (
        <>
        {alert && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-amber-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 transition">
                    {alert}
                </div>
            )}
            <div className="max-w-3xl mx-auto my-12 bg-amber-900 rounded-xl shadow-lg p-8 flex flex-col gap-6">
                <h2 className="text-3xl font-bold text-white mb-4 text-center">Add New Blog</h2>
                
                <label className="text-lg text-amber-100 font-semibold">Title</label>
                <input
                    type="text"
                    value={title}
                    className="bg-white text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter blog title"
                />

                <label className="text-lg text-amber-100 font-semibold">Description</label>
                <input
                    type="text"
                    value={description}
                    className="bg-white text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter blog description"
                />

                <label className="text-lg text-amber-100 font-semibold">Image</label>
                <input
                    type="file"
                    accept=".jpg, .png, .webp, .jpeg, .avif"
                    className="bg-white text-black rounded-md px-4 py-2"
                    onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                            setImage(file)
                        }
                    }}
                />

                <label className="text-lg text-amber-100 font-semibold">Content</label>
                <div className="bg-white rounded-md p-2">
                    <JoditEditor
                        ref={editor}
                        value={content}
                        config={config}
                        tabIndex={1}
                        onBlur={newContent => setContent(newContent)}
                        onChange={newContent => { }}
                        className="text-black"
                    />
                </div>

                <button
                    onClick={handleBlogSubmit}
                    className="mt-4 bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200 shadow-md"
                >
                    Add Blog
                </button>
            </div>
        </>
    )
}

export default AddBlog