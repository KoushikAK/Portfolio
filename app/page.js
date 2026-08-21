"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  ArrowRight, 
  Code2, 
  Rocket, 
  Layers, 
  MousePointerClick, 
  Check, 
  FolderGit2, 
  Mail, 
  Zap, 
  ShieldCheck 
} from "lucide-react";

export default function SaaSLandingPage() {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const pricingRef = useRef(null);

  useGSAP(() => {
    // Fade in Hero items
    const tl = gsap.timeline();
    tl.from(".hero-title", {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out"
    })
    .from(".hero-subtitle", {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: "power3.out"
    }, "-=0.4")
    .from(".hero-ctas", {
      opacity: 0,
      y: 20,
      duration: 0.5,
      ease: "power3.out"
    }, "-=0.3")
    .from(".hero-mockup", {
      opacity: 0,
      scale: 0.95,
      y: 40,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.2");

    // Scroll-triggered animations for Features
    gsap.from(".feature-card", {
      scrollTrigger: {
        trigger: featuresRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 40,
      stagger: 0.15,
      duration: 0.8,
      ease: "power3.out"
    });

    // Scroll-triggered animations for Pricing
    gsap.from(".pricing-card", {
      scrollTrigger: {
        trigger: pricingRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 40,
      stagger: 0.2,
      duration: 0.8,
      ease: "power3.out"
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-slate-950 text-white min-h-screen overflow-x-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute top-[20%] right-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl opacity-50 pointer-events-none"></div>

      {/* HERO SECTION */}
      <section ref={heroRef} className="relative pt-32 pb-24 md:pt-40 md:pb-36 flex flex-col items-center text-center px-4">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-semibold mb-6 animate-pulse hero-title">
            <Sparkles className="h-4 w-4" /> Portfolify 1.0 is officially live!
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent hero-title leading-[1.1] mb-6">
            Build A Premium Developer Portfolio In Seconds
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 hero-subtitle leading-relaxed">
            Choose from hand-crafted themes, dynamic timelines, interactive project modals, and live contact forms. No code, no deployment keys, zero hassle.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 hero-ctas mb-16">
            <Button size="lg" asChild className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90 text-white shadow-lg shadow-indigo-500/25 border-0 px-8 py-6 rounded-xl font-bold text-base transform hover:scale-105 transition">
              <Link href="/register" className="flex items-center gap-2">
                Create Your Free Portfolio <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-slate-800 hover:bg-slate-900/50 hover:text-white px-8 py-6 rounded-xl font-semibold text-base">
              <Link href="/koushik" target="_blank">
                View Live Demo
              </Link>
            </Button>
          </div>
        </div>

        {/* Dashboard Mockup Grid */}
        <div className="w-full max-w-5xl mx-auto px-4 hero-mockup">
          <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 border-b border-slate-800 pb-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="text-xs text-slate-500 ml-2 font-mono">dashboard.portfolify.dev</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2 text-indigo-400 mb-3 font-semibold text-sm">
                  <Code2 className="h-4 w-4" /> 1. Edit Profile info
                </div>
                <div className="h-2 w-3/4 bg-slate-800 rounded mb-2"></div>
                <div className="h-2 w-1/2 bg-slate-800 rounded"></div>
              </div>
              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2 text-purple-400 mb-3 font-semibold text-sm">
                  <FolderGit2 className="h-4 w-4" /> 2. Add Projects & Tags
                </div>
                <div className="h-2 w-5/6 bg-slate-800 rounded mb-2"></div>
                <div className="h-2 w-2/3 bg-slate-800 rounded"></div>
              </div>
              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2 text-pink-400 mb-3 font-semibold text-sm">
                  <Layers className="h-4 w-4" /> 3. Select Premium Theme
                </div>
                <div className="h-2 w-2/3 bg-slate-800 rounded mb-2"></div>
                <div className="h-2 w-1/2 bg-slate-800 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" ref={featuresRef} className="py-24 border-t border-slate-900 bg-slate-950 relative">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
              Everything You Need to Stand Out
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Features engineered specifically to showcase developer portfolios with maximum impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Rocket className="h-6 w-6 text-indigo-400" />}
              title="Deploy Instantly"
              description="Get your own public profile link (e.g. portfolify.dev/koushik) hosted on our global, ultra-fast edge network."
            />
            <FeatureCard 
              icon={<Layers className="h-6 w-6 text-purple-400" />}
              title="Hand-Crafted Themes"
              description="Toggle between modern glassmorphism, minimal terminal dark, or vibrant sci-fi styles with a single click."
            />
            <FeatureCard 
              icon={<MousePointerClick className="h-6 w-6 text-pink-400" />}
              title="Sleek Interactive UI"
              description="Keep recruiters engaged with scroll timelines, project preview dialog modals, and dynamic filter tags."
            />
            <FeatureCard 
              icon={<Mail className="h-6 w-6 text-cyan-400" />}
              title="Integrated Inbox"
              description="Receive client contact messages directly inside your dashboard notifications panel."
            />
            <FeatureCard 
              icon={<Zap className="h-6 w-6 text-yellow-400" />}
              title="Local database"
              description="No database setup, environment keys, or Postgres configs required. Everything runs locally."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-6 w-6 text-emerald-400" />}
              title="SEO Optimized"
              description="Built-in structured metadata and high Performance scores out-of-the-box to rank higher in searches."
            />
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" ref={pricingRef} className="py-24 border-t border-slate-900 bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Start building your portfolio for free, upgrade whenever you need pro features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <PricingCard 
              name="Hobby"
              price="0"
              description="Perfect for junior developers starting out."
              features={[
                "1 Active Public Portfolio",
                "Up to 3 Projects",
                "2 Standard Themes",
                "Standard SEO Metadata",
                "Portfolify Subdomain"
              ]}
              ctaText="Start Free"
              ctaLink="/register"
              popular={false}
            />

            {/* Pro Plan */}
            <PricingCard 
              name="Pro Developer"
              price="9"
              description="Designed for professional engineers and freelancers."
              features={[
                "Unlimited Portfolios",
                "Unlimited Project Items",
                "All Premium Themes (Neon, Sci-Fi)",
                "Custom Domains Mapping",
                "Contact Form Notifications Panel",
                "Priority Email Support"
              ]}
              ctaText="Get Started Pro"
              ctaLink="/register"
              popular={true}
            />

            {/* Enterprise Plan */}
            <PricingCard 
              name="Agency"
              price="29"
              description="For team landing pages and developer agencies."
              features={[
                "Everything in Pro",
                "Multiple Team Members",
                "Custom Branding & Headless API",
                "Custom CSS Injectors",
                "White-label Portfolios",
                "Dedicated Accounts Manager"
              ]}
              ctaText="Contact Sales"
              ctaLink="/#contact"
              popular={false}
            />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 border-t border-slate-900 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <FaqItem 
              question="Do I need to manage databases or deploy keys?"
              answer="No! Portfolify features a fully self-contained file database database system. Once you edit your details, your public portfolio renders dynamically in real-time."
            />
            <FaqItem 
              question="Can I point my custom domain (like koushik.dev)?"
              answer="Yes! Pro users can easily map custom subdomains or full domains directly inside the settings dashboard panel."
            />
            <FaqItem 
              question="Is there a free trial for Pro?"
              answer="Yes! When registering a new account, you get a 14-day free trial of all Pro templates, forms, and domains."
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-slate-900 text-center text-slate-500 text-sm">
        <p className="mb-4">© {new Date().getFullYear()} Portfolify SaaS. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-slate-300">Terms of Service</Link>
          <Link href="/koushik" className="hover:text-indigo-400 font-semibold">Demo User Showcase</Link>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card bg-slate-900/40 p-8 rounded-2xl border border-slate-900 hover:border-slate-800 hover:bg-slate-900/60 shadow-xl transition-all duration-300 flex flex-col gap-4">
      <div className="p-3 bg-slate-950 rounded-xl w-fit border border-slate-800">{icon}</div>
      <h3 className="text-xl font-bold text-slate-100">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function PricingCard({ name, price, description, features, ctaText, ctaLink, popular }) {
  return (
    <div className={`pricing-card bg-slate-900/40 p-8 rounded-3xl border shadow-xl flex flex-col justify-between transition-all duration-300 ${popular ? 'border-indigo-500 relative ring-4 ring-indigo-500/10' : 'border-slate-900'}`}>
      {popular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full shadow-md uppercase tracking-wider">
          Most Popular
        </span>
      )}
      
      <div>
        <h3 className="text-2xl font-bold mb-2">{name}</h3>
        <p className="text-slate-400 text-sm mb-6">{description}</p>
        
        <div className="flex items-baseline gap-1 mb-8">
          <span className="text-5xl font-extrabold">${price}</span>
          <span className="text-slate-500 text-sm">/month</span>
        </div>

        <ul className="space-y-4 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
              <Check className="h-4.5 w-4.5 text-indigo-400 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Button size="lg" asChild className={`w-full py-6 rounded-xl font-bold text-sm transform hover:scale-[1.02] transition ${popular ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 border-0 hover:opacity-90 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-900/60 hover:text-white'}`}>
        <Link href={ctaLink}>{ctaText}</Link>
      </Button>
    </div>
  );
}

function FaqItem({ question, answer }) {
  return (
    <div className="bg-slate-900/30 p-6 rounded-2xl border border-slate-900 hover:border-slate-800 transition">
      <h3 className="text-lg font-bold text-slate-100 mb-2">{question}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{answer}</p>
    </div>
  );
}
