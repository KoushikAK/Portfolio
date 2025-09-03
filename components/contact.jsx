"use client";

import React, { useState } from "react";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { Button } from "./ui/button";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 bg-gradient-to-tr from-indigo-200 via-pink-100 to-purple-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-pink-300 rounded-full filter blur-3xl opacity-30 animate-blob dark:bg-indigo-700"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-300 rounded-full filter blur-3xl opacity-30 animate-blob animation-delay-2000 dark:bg-pink-700"></div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">
          Let&apos;s Connect
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-12 text-lg">
          Got a project or idea? Reach out and let's make it happen together.
        </p>

        {submitted && (
          <div className="mb-6 text-green-600 dark:text-green-400 font-semibold transition">
            Thank you! Your message has been sent.
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 mb-12 backdrop-blur-md bg-white/60 dark:bg-gray-800/60 p-10 rounded-3xl shadow-xl border border-white/30 dark:border-gray-700 transition"
        >
          {/* Name Field */}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="col-span-1 md:col-span-2 p-4 rounded-xl border-2 border-transparent bg-gradient-to-r from-pink-500 via-blue-500 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 focus:outline-none transition transform hover:scale-105"
          />
          {/* Email Field */}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="p-4 rounded-xl border-2 border-transparent bg-gradient-to-r from-pink-500 via-blue-500 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 focus:outline-none transition transform hover:scale-105"
          />

          {/* Message Field */}
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            required
            rows="5"
            className="p-4 rounded-xl border-2 border-transparent bg-gradient-to-r from-pink-500 via-blue-500 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 focus:outline-none transition transform hover:scale-105 md:col-span-2"
          ></textarea>

          <Button
            type="submit"
            className="md:col-span-2 py-3 px-6 font-bold text-white rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 transition transform hover:scale-105"
          >
            Send Message
          </Button>
        </form>

        {/* Social Icons */}
        <div className="flex justify-center space-x-8 text-xl text-gray-700 dark:text-gray-300 transition">
          <a
            href="https://www.linkedin.com/in/koushik-v-a205a7259/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-blue-500 to-indigo-500 hover:from-indigo-500 hover:to-blue-500 text-white p-4 rounded-full shadow-lg transform hover:scale-110 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/KoushikAK"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-gray-800 to-gray-600 hover:from-gray-600 hover:to-gray-800 text-white p-4 rounded-full shadow-lg transform hover:scale-110 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://x.com/Koushik30002677"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-600 hover:to-blue-400 text-white p-4 rounded-full shadow-lg transform hover:scale-110 transition"
          >
            <FaTwitter />
          </a>
        </div>
      </div>
    </section>
  );
}
