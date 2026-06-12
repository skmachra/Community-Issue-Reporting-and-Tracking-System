"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
    ArrowRight,
    FileText,
    LayoutDashboard,
    PlusCircle,
} from "lucide-react";

export default function Home() {
    const { user } = useAuth();

    return (
        <main className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Welcome */}
                <div className="bg-white border rounded-2xl p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-900">
                                Community Issue Reporting System
                            </h1>

                            <p className="mt-2 text-gray-600">
                                Report civic issues, track complaint progress, and improve
                                transparency in public services.
                            </p>
                        </div>

                        {!user ? (
                            <div className="flex gap-3">
                                <Link href="/login" className="px-5 py-2.5 border rounded-xl">
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    className="px-5 py-2.5 bg-blue-600 text-white rounded-xl"
                                >
                                    Register
                                </Link>
                            </div>
                        ) : (
                            <div className="px-4 py-2 bg-blue-50 rounded-xl text-blue-700">
                                Welcome, {user.name}
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-3 gap-5 mt-8">
                    <Link
                        href="/report"
                        className="bg-white border rounded-2xl p-6 hover:border-blue-500 transition"
                    >
                        <PlusCircle className="mb-4" />

                        <h2 className="font-semibold">Report Issue</h2>

                        <p className="text-sm text-gray-500 mt-2">
                            Submit a new complaint with photo and location.
                        </p>
                    </Link>

                    <Link
                        href="/my-reports"
                        className="bg-white border rounded-2xl p-6 hover:border-blue-500 transition"
                    >
                        <FileText className="mb-4" />

                        <h2 className="font-semibold">My Complaints</h2>

                        <p className="text-sm text-gray-500 mt-2">
                            Track status and updates of submitted reports.
                        </p>
                    </Link>

                    <Link
                        href="/dashboard"
                        className="bg-white border rounded-2xl p-6 hover:border-blue-500 transition"
                    >
                        <LayoutDashboard className="mb-4" />

                        <h2 className="font-semibold">Public Dashboard</h2>

                        <p className="text-sm text-gray-500 mt-2">
                            View transparency metrics and issue statistics.
                        </p>
                    </Link>
                </div>

                {/* Categories */}
                <div className="bg-white border rounded-2xl p-6 mt-8">
                    <h2 className="font-semibold mb-5">Supported Categories</h2>

                    <div className="flex flex-wrap gap-3">
                        {[
                            "Garbage",
                            "Pothole",
                            "Streetlight",
                            "Open Manhole",
                            "Encroachment",
                            "Public Safety",
                        ].map((item) => (
                            <span
                                key={item}
                                className="px-4 py-2 bg-gray-100 rounded-lg text-sm"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Process */}
                <div className="bg-white border rounded-2xl p-6 mt-8">
                    <h2 className="font-semibold mb-5">Complaint Workflow</h2>

                    <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="px-4 py-2 bg-yellow-100 rounded-lg">Pending</span>

                        <ArrowRight size={16} />

                        <span className="px-4 py-2 bg-blue-100 rounded-lg">Assigned</span>

                        <ArrowRight size={16} />

                        <span className="px-4 py-2 bg-purple-100 rounded-lg">
                            In Progress
                        </span>

                        <ArrowRight size={16} />

                        <span className="px-4 py-2 bg-green-100 rounded-lg">Resolved</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
