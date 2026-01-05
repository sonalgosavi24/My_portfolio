import React from "react";
import emailjs from "emailjs-com";

const Contact = () => {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      e.target,
      "YOUR_PUBLIC_KEY"
    )
    .then(() => {
      alert("Message sent successfully ✅");
      e.target.reset();
    })
    .catch(() => {
      alert("Something went wrong ❌");
    });
  };


  return (
    <>
    <section
      id="contact">
        <div className="flex justify-center gap-1 p-15 ">
          <div className="w-1/2">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={sendEmail}>

          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-2">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-400 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-2">Your Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-400 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Subject */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-2">Subject</label>
            <input
              type="text"
              placeholder="Subject"
              className="w-full border border-gray-400 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Message */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-2">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full border border-gray-400 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Button */}
          <div className="md:col-span-2 text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition durablack"
            >
              Send Message
            </button>
          </div>

        </form>
          </div>

          <div className="w-1/2 p-10 text-center">
          <h1 className=" text-blue-600 font-bold text-3xl">Get In Touch</h1>  
            <p className="mb-10">
              Have a project or want to work together? Let’s talk 🙂
            </p>            
            <h1 className="font-bold text- text-gray-800">Email</h1>
            <p className="text-gray-500">  gosavisoanl95@gmail.com</p><br/>
            <h1 className="font-bold text- text-gray-800">LinkedIn</h1>
            <p className="text-gray-500"> https://www.Linkedin.com/in/sonal-gosavi-bb7241369</p>
          </div>
        </div>

    </section>
    </>
  );
};

export default Contact;