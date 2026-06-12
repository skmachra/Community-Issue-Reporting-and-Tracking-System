"use client";

import Link from "next/link";
import { useState } from "react";
import {
    Menu,
    X,
    User,
    LogOut,
    LayoutDashboard,
    FileText,
    AlertTriangle,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();

    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6">
                <div className="h-16 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-3"
                    >
                        <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                            CT
                        </div>

                        <div>
                            <h1 className="font-bold text-lg text-gray-900">
                                CivicTrack
                            </h1>

                            <p className="text-xs text-gray-500">
                                Community Issue Reporting
                            </p>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            href="/"
                            className="text-gray-600 hover:text-blue-600 transition"
                        >
                            Home
                        </Link>

                        <Link
                            href="/dashboard"
                            className="text-gray-600 hover:text-blue-600 transition"
                        >
                            Public Dashboard
                        </Link>

                        {user && (
                            <>
                                <Link
                                    href="/report"
                                    className="text-gray-600 hover:text-blue-600 transition"
                                >
                                    Report Issue
                                </Link>

                                <Link
                                    href="/my-reports"
                                    className="text-gray-600 hover:text-blue-600 transition"
                                >
                                    My Complaints
                                </Link>
                            </>
                        )}

                        {user?.role === "admin" && (
                            <Link
                                href="/admin"
                                className="text-gray-600 hover:text-blue-600 transition"
                            >
                                Admin
                            </Link>
                        )}
                    </div>

                    {!user ? (
                        <div className="hidden md:flex items-center gap-3">
                            <Link
                                href="/login"
                                className="px-4 py-2 text-gray-700 hover:text-blue-600"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
                            >
                                Get Started
                            </Link>
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center gap-3">
                            <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-gray-50 border">
                                <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center">
                                    <User size={18} />
                                </div>

                                <div>
                                    <p className="text-sm font-medium">
                                        {user.name}
                                    </p>

                                    <p className="text-xs text-gray-500 capitalize">
                                        {user.role}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={logout}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-red-50 hover:border-red-200 transition"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}

                    <button
                        onClick={() =>
                            setOpen(!open)
                        }
                        className="md:hidden"
                    >
                        {open ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>
                </div>

                {open && (
                    <div className="md:hidden py-4 border-t space-y-3">
                        <Link
                            href="/"
                            className="block"
                        >
                            Home
                        </Link>

                        <Link
                            href="/dashboard"
                            className="block"
                        >
                            Public Dashboard
                        </Link>

                        {user && (
                            <>
                                <Link
                                    href="/report"
                                    className="flex items-center gap-2"
                                >
                                    <AlertTriangle
                                        size={
                                            16
                                        }
                                    />
                                    Report Issue
                                </Link>

                                <Link
                                    href="/my-reports"
                                    className="flex items-center gap-2"
                                >
                                    <FileText
                                        size={
                                            16
                                        }
                                    />
                                    My Complaints
                                </Link>
                            </>
                        )}

                        {user?.role ===
                            "admin" && (
                            <Link
                                href="/admin"
                                className="flex items-center gap-2"
                            >
                                <LayoutDashboard
                                    size={
                                        16
                                    }
                                />
                                Admin Dashboard
                            </Link>
                        )}

                        {!user ? (
                            <div className="flex flex-col gap-2 pt-2">
                                <Link
                                    href="/login"
                                    className="border rounded-xl px-4 py-2 text-center"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    className="bg-blue-600 text-white rounded-xl px-4 py-2 text-center"
                                >
                                    Register
                                </Link>
                            </div>
                        ) : (
                            <button
                                onClick={
                                    logout
                                }
                                className="w-full mt-2 border rounded-xl px-4 py-2"
                            >
                                Logout
                            </button>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
}