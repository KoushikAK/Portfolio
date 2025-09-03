"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white flex flex-col items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Background Premium Glow */}
      <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 blur-[200px] opacity-30 rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 blur-[180px] opacity-20 rounded-full" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-4xl z-10"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
          Koushik
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
          Full-Stack Engineer
        </h2>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
          I specialize in crafting sleek, scalable, and high-performance web
          applications. Passionate about blending modern technologies with clean
          design to deliver seamless digital experiences.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 hover:from-purple-700 hover:via-pink-600 hover:to-indigo-700 text-white px-10 py-6 rounded-2xl shadow-xl shadow-purple-700/30 transition-all duration-300"
          >
            View My Work
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-purple-400 hover:border-pink-400 text-gray-200 hover:text-white px-10 py-6 rounded-2xl backdrop-blur-md bg-white/5 transition-all duration-300"
          >
            Get In Touch
          </Button>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span className="text-gray-400 text-sm">Scroll Down</span>
        <div className="w-1.5 h-8 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full animate-bounce" />
      </motion.div>
    </section>
  );
}
