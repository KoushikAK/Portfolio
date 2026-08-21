"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem(
          "portfolio_session",
          JSON.stringify({
            username: data.user.username,
            name: data.user.name,
          })
        );
        router.push("/dashboard");
      } else {
        setError(data.error || "Registration failed");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full filter blur-3xl opacity-50"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full filter blur-3xl opacity-50"></div>

      <Link href="/" className="absolute top-8 left-8 text-sm text-slate-400 hover:text-white flex items-center gap-1.5 transition">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>

      <Card className="w-full max-w-md bg-slate-900/60 border-slate-800 shadow-2xl backdrop-blur-md rounded-2xl relative z-10">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 w-fit">
              <Sparkles className="h-6 w-6 text-indigo-400 animate-pulse" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Create Your Account
          </CardTitle>
          <CardDescription className="text-slate-400">
            Start building your custom developer portfolio today
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
                ⚠️ {error}
              </div>
            )}

            <div className="space-y-1.5 text-left">
              <label htmlFor="name" className="text-sm font-semibold text-slate-300">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="e.g. Koushik"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 bg-slate-950/80 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-600 transition"
              />
            </div>

            <div className="space-y-1.5 text-left">
              <label htmlFor="username" className="text-sm font-semibold text-slate-300">
                Choose Username (your public URL)
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-sm text-slate-600 font-mono select-none">
                  portfolify.dev/
                </span>
                <input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="username"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full p-3 pl-[105px] bg-slate-950/80 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-600 transition font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label htmlFor="password" className="text-sm font-semibold text-slate-300">
                Choose Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Min. 6 characters"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 bg-slate-950/80 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-600 transition"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full py-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl border-0 hover:opacity-90 transform active:scale-95 transition flex justify-center items-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Creating Account...
                </>
              ) : (
                "Get Started (Free)"
              )}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-slate-800/60 pt-4 pb-6">
          <p className="text-sm text-slate-400">
            Already have an account?{" "}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition">
              Log in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
