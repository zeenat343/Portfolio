import React from 'react'

const Contact = () => {
  return (
   <section
      id="contact"
      className="py-20
px-4"
    >
      <h2 className="text-3xl font-bold mb-6 text-center mt-5  font-serif">Contact Me</h2>
      <form
        className="max-w-xl mx-auto
flex flex-col gap-4"
      >
        <input type="text" placeholder="Name" className="p-2 border rounded" />
        <input
          type="email"
          placeholder="Email"
          className="p-2 border rounded"
        />
        <textarea
          placeholder="Message"
          className="p-2 border rounded rows={4}"
        ></textarea>
        <button className="px-4 py-2 bg-blue-100  text-black rounded 3xl hover:bg-blue-300 transition">
          Send Message
        </button>
      </form>
    </section>
  )
}

export default Contact
