import React from 'react'
import Blogs from '../pages/Blogs'

const Home = () => {
    return (
        <>
            <main className="h-[calc(100vh-60px)] bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 mb-7 flex flex-col justify-center items-center">
                <div className="text-white text-center">
                    <p className="text-[7vw] font-extrabold drop-shadow-lg mb-4">Welcome to Blogs</p>
                    <span className="text-lg md:text-2xl font-medium bg-white/20 px-4 py-2 rounded-lg shadow-md text-amber-100">
                        Discover, Share, and Connect
                    </span>
                </div>
            </main>
            <section className="max-w-5xl mx-auto px-4">
                <Blogs />
            </section>
        </>
    )
}

export default Home