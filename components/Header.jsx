import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ModeToggle } from "./mode-toggle";

const Header = () => {
  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <Image
            src={"/5.png"}
            alt="Portfolio"
            width={800}
            height={800}
            className="h-12 py-1 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About Me</Link>
          <Link href="/contact">Contact Me</Link>
          <Link href="/projects">My Projects</Link>
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Header;
