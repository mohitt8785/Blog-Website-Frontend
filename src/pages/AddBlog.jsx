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
    const [loading, setLoading] = useState(false)

    const editor = useRef(null);
    const fileInputRef = useRef(null);
    const navigate = useNavigate()

    const config = useMemo(() => ({
        readonly: false,
    }),
        []
    );

    async function handleBlogSubmit() {
        if (!title.trim() || !content.trim()) {
            setAlert("Title and content are required.")
            setTimeout(() => setAlert(""), 2000)
            return
        }

        setLoading(true)

        try {
            let blogData = new FormData()
            blogData.append("title", title);
            blogData.append("description", description);
            blogData.append("content", content);
            if (image) blogData.append("image", image);

            // debug FormData contents (console.log(FormData) isn't helpful)
            for (let pair of blogData.entries()) {
                console.log(pair[0], pair[1]);
            }

            const response = await axios.post(
                `${backend_Url}/api/v1/blogs/addblog`,
                blogData,
                { withCredentials: true }
            )

            console.log(response.data)
            setAlert("Blog added successfully!")
            setTitle("")
            setDescription("")
            setContent("")
            setImage(null)
            if (fileInputRef.current) fileInputRef.current.value = ""
            setTimeout(() => setAlert(""), 2000)

            // optionally navigate to blogs or the created blog
            // navigate("/blogs")
        } catch (error) {
            console.log(error?.response?.data || error)
            setAlert("Failed to add blog.")
            setTimeout(() => setAlert(""), 2000)
        } finally {
            setLoading(false)
        }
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
                    ref={fileInputRef}
                    type="file"
                    accept=".jpg, .png, .webp, .jpeg, .avif"
                    className="bg-white text-black rounded-md px-4 py-2"
                    onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                            setImage(file)
                        } else {
                            setImage(null)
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
                        onChange={newContent => setContent(newContent)}
                        className="text-black"
                    />
                </div>

                <button
                    onClick={handleBlogSubmit}
                    disabled={loading}
                    className="mt-4 bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200 shadow-md disabled:opacity-60"
                >
                    {loading ? "Adding..." : "Add Blog"}
                </button>
            </div>
        </>
    )
}

export default AddBlog