"use client";

import {
    useEffect,
    useState,
} from "react";

import api from "@/lib/api";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function MyReports() {
    const [reports, setReports] =
        useState([]);

    useEffect(() => {
        const fetchReports =
            async () => {
                const res =
                    await api.get(
                        "/reports/mine"
                    );

                setReports(
                    res.data
                );
            };

        fetchReports();
    }, []);

    return (
        <ProtectedRoute>
            <div className="max-w-6xl mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">
                    My Complaints
                </h1>

                <div className="grid md:grid-cols-3 gap-5">
                    {reports.map(
                        (
                            report
                        ) => (
                            <div
                                key={report._id}
                                className="border rounded-lg overflow-hidden"
                            >
                                <img
                                    src={
                                        report.imageUrl
                                    }
                                    alt=""
                                    className="h-52 w-full object-cover"
                                />

                                <div className="p-4">
                                    <h2 className="font-bold">
                                        {report.title}
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        {report.category}
                                    </p>

                                    <span className="inline-block mt-2 px-3 py-1 rounded bg-gray-100">
                                        {report.status}
                                    </span>
                                    <p className="mt-2 text-sm">
                                        Supporters:
                                        {" "}
                                        {report.supportCount}
                                    </p>
                                    {report.isEscalated && (
                                        <div className="mt-2 text-red-500 font-semibold">
                                            Escalated
                                            {" "}
                                            (
                                            {
                                                report.escalationLevel
                                            }
                                            )
                                        </div>
                                    )}
                                    <a
                                        href={`/report/${report._id}`}
                                        className="block mt-3 text-blue-600"
                                    >
                                        View Details
                                    </a>
                                </div>
                            </div>
                        )
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}