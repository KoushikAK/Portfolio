"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Side - Profile Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex-shrink-0"
        >
          <Card className="rounded-2xl shadow-lg overflow-hidden border border-muted">
            <CardContent className="">
              <Image
                src="/Koushik pic.jpg" // <-- Replace with your professional headshot
                alt="Profile"
                width={350}
                height={350}
                className="object-cover rounded-2xl"
                priority
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Side - About Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 max-w-xl text-center lg:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            I’m <span className="font-semibold text-foreground">Koushik</span>, a passionate{" "}
            <span className="font-semibold text-foreground">Frontend Developer</span> who loves
            crafting seamless digital experiences. My journey into tech started with curiosity and
            quickly grew into a commitment to building elegant, scalable, and impactful products.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            My professional philosophy revolves around **clean code**, **great design**, and
            **user-first experiences**. I constantly explore modern frameworks and tools while
            staying rooted in timeless development principles.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Outside of coding, I enjoy learning emerging trends, solving UI/UX challenges, and
            collaborating on projects that make a difference.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
