import React, { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { ToastContainer, toast } from "react-toastify";

export default function ContactForm() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const data = {
      fullname: fullname,
      email: email,
      message: message,
    };
    console.log("message sent successfullu...", data);
    toast("message sent successfully..");
    setFullname("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-between">
      {/* Nav */}
      <Nav />

      <h2 className="text-3xl font-semibold text-center font-serif border-b">Get in touch</h2>

      <div className="md:w-[500px] w-full rounded-2xl md:p-4 p-6">
        <form className="flex flex-col items-start gap-3" onSubmit={onSubmit}>
          <div className="w-full flex flex-col items-start gap-0.5">
            <label className="text-left">Full Name</label>
            <input
              value={fullname}
              type="text"
              required
              name="fullname"
              placeholder="Your name"
              className="w-full p-1.5 border rounded-md px-3"
              onChange={(e) => setFullname(e.target.value)}
            />
          </div>

          <div className="w-full flex flex-col items-start gap-0.5">
            <label className="text-left">Email</label>
            <input
              value={email}
              type="email"
              required
              name="email"
              placeholder="you@example.com"
              className="w-full p-1.5 border rounded-md px-3"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="w-full flex flex-col items-start gap-0.5">
            <label className="text-left">Message</label>
            <textarea
              name="message"
              placeholder="How can we help?"
              rows="5"
              required
              className="w-full p-1.5 border rounded-md px-3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit">Send Message</button>
        </form>
        <ToastContainer />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
