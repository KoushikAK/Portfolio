"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";
import { Sparkles, LayoutDashboard, LogOut } from "lucide-react";

const Header = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  // Check login state on client
  useEffect(() => {
    const session = localStorage.getItem("portfolio_session");
    if (session) {
      try {
        const data = JSON.parse(session);
        setIsLoggedIn(true);
        setUsername(data.username);
      } catch (e) {
        localStorage.removeItem("portfolio_session");
      }
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("portfolio_session");
    setIsLoggedIn(false);
    setUsername("");
    router.push("/");
  };

  // Helper to determine if we are on a public user portfolio page
  const isPublicPortfolio = () => {
    const parts = pathname.split("/").filter(Boolean);
    // Dynamic user route: /koushik or /johndoe (length 1 and not keywords)
    return (
      parts.length === 1 &&
      !["login", "register", "dashboard"].includes(parts[0])
    );
  };

  const getUsernameFromPath = () => {
    const parts = pathname.split("/").filter(Boolean);
    return parts[0] || "";
  };

  // SaaS Navigation Layout
  const renderSaaSNav = () => (
    <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-indigo-500 animate-pulse" />
        <span className="text-xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Portfolify
        </span>
      </Link>

      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-muted-foreground">
        <Link href="/#features" className="hover:text-foreground transition">
          Features
        </Link>
        <Link href="/#pricing" className="hover:text-foreground transition">
          Pricing
        </Link>
        <Link href="/#faq" className="hover:text-foreground transition">
          FAQ
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <ModeToggle />
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard" className="flex items-center gap-1.5">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            </Button>
            <Button variant="destructive" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button size="sm" asChild className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0 hover:opacity-90">
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );

  // Dynamic Portfolio Navigation Layout
  const renderPortfolioNav = () => {
    const user = getUsernameFromPath();
    return (
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href={`/${user}`} className="text-xl font-bold capitalize">
          ✨ {user}
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <a href={`/${user}#about`} className="text-sm font-medium hover:text-indigo-500 transition">About</a>
          <a href={`/${user}#skills`} className="text-sm font-medium hover:text-indigo-500 transition">Skills</a>
          <a href={`/${user}#projects`} className="text-sm font-medium hover:text-indigo-500 transition">Projects</a>
          <a href={`/${user}#experience`} className="text-sm font-medium hover:text-indigo-500 transition">Experience</a>
          <a href={`/${user}#contact`} className="text-sm font-medium hover:text-indigo-500 transition">Contact</a>
        </div>

        <div className="flex items-center space-x-4">
          <ModeToggle />
          <Button size="sm" variant="outline" asChild className="border-indigo-500/30 hover:bg-indigo-50/10 text-indigo-500 text-xs gap-1">
            <Link href="/">
              <Sparkles className="h-3 w-3 text-indigo-500" /> Build Yours
            </Link>
          </Button>
        </div>
      </nav>
    );
  };

  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60 transition-all border-muted">
      {isPublicPortfolio() ? renderPortfolioNav() : renderSaaSNav()}
    </header>
  );
};

export default Header;
