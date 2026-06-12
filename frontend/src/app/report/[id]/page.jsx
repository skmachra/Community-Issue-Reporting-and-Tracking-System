"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    useParams,
} from "next/navigation";

import api from "@/lib/api";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function ReportDetails() {
    const { id } =
        useParams();

    const [report, setReport] =
        useState(null);

    const [updates, setUpdates] =
        useState([]);

    useEffect(() => {
        const load =
            async () => {
                const res =
                    await api.get(
                        `/reports/${id}`
                    );

                setReport(
                    res.data.report
                );

                setUpdates(
                    res.data.updates
                );
            };

        load();
    }, [id]);

    if (!report)
        return (
            <div>
                Loading...
            </div>
        );

    return (
        <ProtectedRoute>
            <div className="max-w-4xl mx-auto p-6">
                <img
                    src={
                        report.imageUrl
                    }
                    alt=""
                    className="w-full h-96 object-cover rounded-lg"
                />

                <h1 className="text-3xl font-bold mt-5">
                    {report.title}
                </h1>

                <p className="mt-3 text-gray-600">
                    {
                        report.description
                    }
                </p>

                <div className="mt-4 flex gap-3">
                    <span className="px-3 py-1 bg-gray-100 rounded">
                        {
                            report.category
                        }
                    </span>

                    <span className="px-3 py-1 bg-blue-100 rounded">
                        {
                            report.status
                        }
                    </span>
                </div>
                {report.isEscalated && (
                    <div className="mt-3 bg-red-100 text-red-600 px-3 py-2 rounded">
                        Escalation Level:
                        {" "}
                        {
                            report.escalationLevel
                        }
                    </div>
                )}
                <h2 className="text-2xl font-bold mt-8 mb-4">
                    Timeline
                </h2>

                <div className="space-y-4">
                    {updates.map(
                        (
                            update
                        ) => (
                            <div
                                key={update._id}
                                className="border-l-4 border-blue-500 pl-4 py-2"
                            >
                                <h3 className="font-semibold">
                                    {update.status}
                                </h3>

                                <p>{update.note}</p>

                                {update.proofImage && (
                                    <img
                                        src={
                                            update.proofImage
                                        }
                                        alt=""
                                        className="w-48 mt-2 rounded"
                                    />
                                )}

                                <p className="text-sm text-gray-500">
                                    {new Date(
                                        update.createdAt
                                    ).toLocaleString()}
                                </p>
                            </div>
                        )
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}