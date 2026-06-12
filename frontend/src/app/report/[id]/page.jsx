"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import api from "@/lib/api";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function ReportDetails() {
    const { id } = useParams();

    const [report, setReport] = useState(null);

    const [updates, setUpdates] = useState([]);

    useEffect(() => {
        const load = async () => {
            const res = await api.get(`/reports/${id}`);

            setReport(res.data.report);

            setUpdates(res.data.updates);
        };

        load();
    }, [id]);

    if (!report) {
        return <div className="max-w-5xl mx-auto p-6">Loading...</div>;
    }

    return (
        <ProtectedRoute>
            <div className="max-w-5xl mx-auto p-6 space-y-6">
                <div>
                    <h1 className="text-2xl font-semibold">Complaint Details</h1>

                    <p className="text-gray-500 mt-1">
                        Track issue progress and resolution updates.
                    </p>
                </div>

                {/* Complaint Card */}

                <div className="bg-white border rounded-2xl overflow-hidden">
                    <img
                        src={report.imageUrl}
                        alt=""
                        className="w-full h-80 object-cover"
                    />

                    <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="px-3 py-1 rounded-lg bg-gray-100 text-sm">
                                {report.category}
                            </span>

                            <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-sm">
                                {report.status}
                            </span>
                        </div>

                        <h2 className="text-xl font-semibold">{report.title}</h2>

                        <p className="mt-3 text-gray-600">{report.description}</p>

                        <div className="mt-5 grid md:grid-cols-3 gap-4">
                            <InfoCard label="Supporters" value={report.supportCount || 0} />

                            <InfoCard
                                label="Anonymous"
                                value={report.anonymous ? "Yes" : "No"}
                            />

                            <InfoCard label="Status" value={report.status} />
                        </div>

                        {report.isEscalated && (
                            <div className="mt-5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                                Escalated • Level {report.escalationLevel}
                            </div>
                        )}
                    </div>
                </div>

                {/* Timeline */}

                <div className="bg-white border rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-6">Status Timeline</h2>

                    <div className="space-y-6">
                        {updates.map((update, index) => (
                            <div key={update._id} className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-blue-600" />

                                    {index !== updates.length - 1 && (
                                        <div className="w-0.5 flex-1 bg-gray-200 mt-2" />
                                    )}
                                </div>

                                <div className="flex-1 pb-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold">{update.status}</h3>

                                        <span className="text-sm text-gray-500">
                                            {new Date(update.createdAt).toLocaleString()}
                                        </span>
                                    </div>

                                    {update.note && (
                                        <p className="mt-2 text-gray-600">{update.note}</p>
                                    )}

                                    {update.proofImage && (
                                        <img
                                            src={update.proofImage}
                                            alt=""
                                            className="mt-3 w-56 rounded-xl border"
                                        />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}

function InfoCard({ label, value }) {
    return (
        <div className="border rounded-xl p-4">
            <p className="text-sm text-gray-500">{label}</p>

            <p className="font-semibold mt-1">{value}</p>
        </div>
    );
}
