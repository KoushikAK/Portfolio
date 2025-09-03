"use client";

import React, { useEffect, useRef } from "react";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const canvasRef = useRef(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = 400; // Increased height
    const particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fill();
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = 400;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <footer className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-5">
      {/* Canvas for particles */}
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none"></canvas>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        
        {/* Left: Name & social icons */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <p className="font-bold text-2xl relative inline-block group cursor-pointer">
            Koushik
            <span className="absolute left-0 -bottom-1 w-0 h-1 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </p>

          <div className="flex space-x-4">
            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer"
               className="text-white hover:text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-300">
              <FaLinkedin size={28} />
            </a>
            <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer"
               className="text-white hover:text-transparent bg-clip-text bg-gradient-to-r from-gray-400 via-gray-200 to-white transition-all duration-300">
              <FaGithub size={28} />
            </a>
            <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer"
               className="text-white hover:text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 transition-all duration-300">
              <FaTwitter size={28} />
            </a>
          </div>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <a href="#" className="hover:text-blue-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
        </div>

        {/* Right: Contact / Newsletter */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <h3 className="text-lg font-semibold">Get in Touch</h3>
          <p className="text-gray-400">Feel free to reach out or subscribe for updates.</p>
          <form className="flex flex-col sm:flex-row gap-2 w-full max-w-xs">
            <input type="email" placeholder="Your Email"
                   className="px-3 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <button type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-md hover:scale-105 transition-transform duration-300">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom: Copyright */}
      <div className="mt-12 text-center text-gray-400">
        &copy; {currentYear} Koushik. All rights reserved.
      </div>
    </footer>
  );
}
