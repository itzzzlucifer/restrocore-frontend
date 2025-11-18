"use client";

import { useState } from "react";
import { ArrowRight, Lock, Mail, User, Loader2, CheckCircle } from "lucide-react";
import type { NextPage } from "next";
import axios from 'axios'; // 💡 NEW: Import Axios for API calls

const API_URL = "/api/users"; // 💡 Define your API endpoint

const SignUpPage: NextPage = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        // Mongoose User Model requires a minimum length of 8
        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        setLoading(true);

        try {
            const userData = { username, email, password };
            
            // 💡 REAL API CALL: POSTs data to your backend's user route
            const response = await axios.post(API_URL, userData);

            if (response.data.status === 'success') {
                setSuccess(true);
                // Clear fields on successful registration
                setUsername('');
                setEmail('');
                setPassword('');
                setConfirmPassword('');
            }

        } catch (err) {
            // Use Axios error handling to get specific error message from the backend
            if (axios.isAxiosError(err) && err.response) {
                // If backend returns a 400 (Bad Request) for validation/duplicate errors
                if (err.response.status === 400) {
                    // Display the specific message from the userController
                    setError(err.response.data.message || 'Invalid data or user already exists.');
                } else if (err.response.status === 500) {
                    setError('Server error. Could not create user. Check server logs.');
                }
            } else {
                setError("An unexpected network error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans">
            {/* Sign-Up Card Container */}
            <div className="w-full max-w-lg bg-slate-900 rounded-xl shadow-2xl shadow-slate-900/50 p-8 md:p-12 border border-slate-800 transition-all duration-500 hover:shadow-cyan-500/20">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-white">
                        Join <span className="text-cyan-400">Restro</span> Core
                    </h1>
                    <p className="mt-3 text-slate-400">Create your account to get started with the management system.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Username Input (Required, Max 30 chars) */}
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-2">
                            Username
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Choose a unique username"
                                required
                                maxLength={30} 
                                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors duration-200 placeholder-slate-500"
                            />
                        </div>
                    </div>
                    
                    {/* Email Input (Required, Unique) */}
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

                    {/* Password Input (Min 8 chars) */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                            Password (Min. 8 characters)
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

                    {/* Confirm Password Input */}
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-2">
                            Confirm Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Repeat password"
                                required
                                minLength={8}
                                className="w-full pl-10 pr-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors duration-200 placeholder-slate-500"
                            />
                        </div>
                        {password && confirmPassword && password !== confirmPassword && (
                             <p className="mt-2 text-xs text-red-500">Passwords do not match.</p>
                        )}
                    </div>
                    
                    {/* Status Messages */}
                    {error && (
                        <div className="bg-red-900/30 border border-red-700 text-red-400 text-sm p-3 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="bg-green-900/30 border border-green-700 text-green-400 text-sm p-3 rounded-lg flex items-center justify-center gap-2">
                            <CheckCircle className="h-5 w-5" />
                            <span>Account created successfully!</span>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading || password !== confirmPassword}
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
                                Sign Up <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>

                {/* Footer/Utility Links */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-slate-400">
                        Already have an account?{" "}
                        <a
                            href="/login" 
                            className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors duration-200"
                        >
                            Sign In
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;