"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
    const router = useRouter();

    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    const { register, handleSubmit } = useForm();

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const res = await api.post("/auth/register", data);

            login(res.data.token, res.data.user);

            toast.success("Registration Successful");

            router.push("/");
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-6 py-10 bg-gray-50">
            <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <div className="mb-8">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Create Account
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Register to report and track civic issues.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>

                        <input
                            {...register("name")}
                            placeholder="Enter your full name"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            {...register("email")}
                            placeholder="Enter your email"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            {...register("password")}
                            placeholder="Create a password"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium transition hover:bg-blue-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="text-blue-600 font-medium hover:underline cursor-pointer"
                    >
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
}
