"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import api from "@/lib/api";

import AdminRoute from "@/components/AdminRoute";

export default function AdminReportsPage() {
    const [reports, setReports] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadReports = async () => {
            try {
                const res = await api.get("/admin/reports");

                setReports(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadReports();
    }, []);

    return (
        <AdminRoute>
            <div className="max-w-7xl mx-auto p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-semibold">All Reports</h1>

                    <p className="text-gray-500 mt-1">
                        View all submitted civic complaints.
                    </p>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-24 bg-gray-100 rounded-2xl animate-pulse"
                            />
                        ))}
                    </div>
                ) : reports.length === 0 ? (
                    <div className="bg-white border rounded-2xl p-10 text-center text-gray-500">
                        No reports found.
                    </div>
                ) : (
                    <div className="bg-white border rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b bg-gray-50">
                                        <th className="text-left p-4">Title</th>

                                        <th className="text-left p-4">Category</th>

                                        <th className="text-left p-4">Ward</th>

                                        <th className="text-left p-4">Status</th>

                                        <th className="text-left p-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {reports.map((report) => (
                                        <tr key={report._id} className="border-b hover:bg-gray-50">
                                            <td className="p-4">{report.title}</td>

                                            <td className="p-4">{report.category}</td>

                                            <td className="p-4">{report.ward || "-"}</td>

                                            <td className="p-4">
                                                <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-sm">
                                                    {report.status}
                                                </span>
                                            </td>

                                            <td className="p-4">
                                                <Link
                                                    href={`/reports/${report._id}`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </AdminRoute>
    );
}
