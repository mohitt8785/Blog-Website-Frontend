import React from 'react'

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add your submit logic here
  };

  return (
    <div className="max-w-xl mx-auto my-16 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">Contact Us</h2>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          className="bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="bg-amber-100 text-black rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
        />
        <button
          type="submit"
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200 shadow-md"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}

export default Contact