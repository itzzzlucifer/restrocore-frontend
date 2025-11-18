"use client";

import { useState } from "react";
import { ArrowRight, Lock, Mail, Loader2 } from "lucide-react";
import type { NextPage } from "next";

const LoginPage: NextPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        // --- Simulated Login Logic ---
        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            if (email === "manager@restro.com" && password === "12345678") {
                // Success: In a real app, you would handle token and redirect here
                alert("Login Successful! Redirecting to dashboard...");
                // Example: router.push('/dashboard');
            } else {
                setError("Invalid email or password. Please try again.");
            }
        } catch (err) {
            setError("An unexpected error occurred during login.");
        } finally {
            setLoading(false);
        }
        // --- End Simulated Login Logic ---
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans">
            {/* Login Card Container */}
            <div className="w-full max-w-md bg-slate-900 rounded-xl shadow-2xl shadow-slate-900/50 p-8 md:p-10 border border-slate-800 transition-all duration-500 hover:shadow-cyan-500/20">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-white">
                        Welcome to <span className="text-cyan-400">Restro</span> Core
                    </h1>
                    <p className="mt-3 text-slate-400">Sign in to manage your restaurant's operations.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors duration-200 placeholder-slate-500"
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                minLength={8}
                                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors duration-200 placeholder-slate-500"
                            />
                        </div>
                    </div>
                    
                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-900/30 border border-red-700 text-red-400 text-sm p-3 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full flex items-center justify-center gap-3 py-3 px-6 rounded-lg text-lg font-bold transition-all duration-300 ${
                            loading 
                                ? "bg-cyan-700/50 text-cyan-200 cursor-not-allowed" 
                                : "bg-cyan-500 hover:bg-cyan-600 text-white hover:scale-[1.01]"
                        }`}
                    >
                        {loading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <>
                                Sign In <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>

                {/* Footer/Utility Links */}
                <div className="mt-8 text-center">
                    <a
                        href="#"
                        className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
                    >
                        Forgot Password?
                    </a>
                    <p className="mt-6 text-xs text-slate-500">
                        For support, please contact: <span className="text-slate-400">+977-9861927475</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;