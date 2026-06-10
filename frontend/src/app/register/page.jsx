"use client";

import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import api from "@/lib/api";

import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
    const router = useRouter();

    const { login } =
        useAuth();

    const {
        register,
        handleSubmit,
    } = useForm();

    const onSubmit = async (
        data
    ) => {
        try {
            const res =
                await api.post(
                    "/auth/register",
                    data
                );

            login(
                res.data.token,
                res.data.user
            );

            toast.success(
                "Registration Successful"
            );

            router.push("/");
        } catch (err) {
            toast.error(
                err.response?.data
                    ?.message ||
                    "Something went wrong"
            );
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center">
            <form
                onSubmit={handleSubmit(
                    onSubmit
                )}
                className="w-full max-w-md p-6 border rounded-lg space-y-4"
            >
                <h1 className="text-3xl font-bold">
                    Register
                </h1>

                <input
                    {...register(
                        "name"
                    )}
                    placeholder="Name"
                    className="w-full border p-3 rounded"
                />

                <input
                    {...register(
                        "email"
                    )}
                    placeholder="Email"
                    className="w-full border p-3 rounded"
                />

                <input
                    type="password"
                    {...register(
                        "password"
                    )}
                    placeholder="Password"
                    className="w-full border p-3 rounded"
                />

                <button
                    className="w-full bg-black text-white py-3 rounded"
                >
                    Register
                </button>
            </form>
        </div>
    );
}