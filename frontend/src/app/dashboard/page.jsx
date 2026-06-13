"use client";

import { useEffect, useState } from "react";

import dynamic from "next/dynamic";

import api from "@/lib/api";

const IssueMap = dynamic(() => import("@/components/dashboard/IssueMap"), {
    ssr: false,
});

export default function DashboardPage() {
    const [data, setData] = useState(null);

    useEffect(() => {
        const load = async () => {
            const res = await api.get("/public/dashboard");

            setData(res.data);
        };

        load();
    }, []);

    if (!data) {
        return (
            <div className="max-w-7xl mx-auto p-6">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 w-56 bg-gray-200 rounded" />

                    <div className="grid md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="h-28 bg-gray-200 rounded-2xl" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const resolutionRate =
        data.total === 0 ? 0 : Math.round((data.resolved / data.total) * 100);

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold">Public Dashboard</h1>

                <p className="text-gray-500 mt-1">
                    Transparency and issue tracking overview.
                </p>
            </div>

            <div className="grid md:grid-cols-4 gap-5 mb-8">
                <StatCard title="Total Reports" value={data.total} />

                <StatCard title="Resolved" value={data.resolved} color="green" />

                <StatCard title="Pending" value={data.pending} color="yellow" />

                <StatCard title="Escalated" value={data.escalated} color="red" />
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 bg-white border rounded-2xl p-6">
                    <div className="flex justify-between mb-3">
                        <h2 className="font-semibold">Resolution Rate</h2>

                        <span className="font-semibold text-green-600">
                            {resolutionRate}%
                        </span>
                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-green-500 rounded-full"
                            style={{
                                width: `${resolutionRate}%`,
                            }}
                        />
                    </div>

                    <p className="text-sm text-gray-500 mt-3">
                        Percentage of complaints successfully resolved.
                    </p>
                </div>

                <div className="bg-white border rounded-2xl p-6">
                    <h2 className="font-semibold mb-4">Categories</h2>

                    <div className="space-y-3">
                        {Object.entries(data.categories).map(([category, count]) => (
                            <div key={category} className="flex justify-between text-sm">
                                <span>{category}</span>

                                <span className="font-medium">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-white border rounded-2xl p-6">
                    <h2 className="font-semibold mb-4">Ward Resolution Performance</h2>

                    <div className="space-y-4">
                        {data.wardPerformance?.map((ward) => (
                            <div key={ward.ward}>
                                <div className="flex justify-between mb-1">
                                    <span>{ward.ward}</span>

                                    <span>{ward.rate}%</span>
                                </div>

                                <div className="h-2 bg-gray-200 rounded-full">
                                    <div
                                        className="h-2 bg-blue-600 rounded-full"
                                        style={{
                                            width: `${ward.rate}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="bg-white border rounded-2xl p-6 mb-8">
                <h2 className="font-semibold mb-5">Recent Resolutions</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {data.recentResolved?.map((report) => (
                        <div key={report._id} className="border rounded-xl overflow-hidden">
                            <div className="grid grid-cols-2">
                                <img
                                    src={report.imageUrl}
                                    alt=""
                                    className="h-36 w-full object-cover"
                                />

                                <img
                                    src={report.proofImage}
                                    alt=""
                                    className="h-36 w-full object-cover"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="font-medium">{report.title}</h3>

                                <p className="text-sm text-gray-500 mt-1">{report.category}</p>

                                <div className="mt-3 inline-flex px-3 py-1 rounded-lg bg-green-100 text-green-700 text-sm">
                                    Resolved
                                </div>

                                <div className="mt-2 text-xs text-gray-500">Before → After</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-white border rounded-2xl p-6">
                <h2 className="font-semibold mb-4">Issue Locations</h2>

                <div className="overflow-hidden rounded-xl">
                    <IssueMap reports={data.reports} />
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, color = "blue" }) {
    const colors = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-green-50 text-green-600",
        yellow: "bg-yellow-50 text-yellow-600",
        red: "bg-red-50 text-red-600",
    };

    return (
        <div className="bg-white border rounded-2xl p-5">
            <div
                className={`inline-flex px-3 py-1 rounded-lg text-sm font-medium ${colors[color]}`}
            >
                {title}
            </div>

            <div className="mt-4 text-3xl font-bold">{value}</div>
        </div>
    );
}
