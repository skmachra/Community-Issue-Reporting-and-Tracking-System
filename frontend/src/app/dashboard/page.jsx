"use client";

import {
    useEffect,
    useState,
} from "react";

import dynamic from "next/dynamic";

import api from "@/lib/api";

const IssueMap =
    dynamic(
        () =>
            import(
                "@/components/dashboard/IssueMap"
            ),
        {
            ssr: false,
        }
    );

export default function DashboardPage() {
    const [data, setData] =
        useState(null);

    useEffect(() => {
        const load =
            async () => {
                const res =
                    await api.get(
                        "/public/dashboard"
                    );

                setData(
                    res.data
                );
            };

        load();
    }, []);

    if (!data)
        return (
            <div>
                Loading...
            </div>
        );

    const resolutionRate =
        data.total === 0
            ? 0
            : Math.round(
                  (data.resolved /
                      data.total) *
                      100
              );

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-4xl font-bold mb-8">
                Public Dashboard
            </h1>

            <div className="grid md:grid-cols-4 gap-5 mb-8">
                <Card
                    title="Total"
                    value={
                        data.total
                    }
                />

                <Card
                    title="Resolved"
                    value={
                        data.resolved
                    }
                />

                <Card
                    title="Pending"
                    value={
                        data.pending
                    }
                />

                <Card
                    title="Escalated"
                    value={
                        data.escalated
                    }
                />
            </div>

            <div className="bg-white border rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">
                    Resolution Rate
                </h2>

                <div className="w-full bg-gray-200 rounded-full h-6">
                    <div
                        className="bg-green-500 h-6 rounded-full"
                        style={{
                            width: `${resolutionRate}%`,
                        }}
                    />
                </div>

                <p className="mt-2">
                    {
                        resolutionRate
                    }
                    %
                </p>
            </div>

            <div className="bg-white border rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">
                    Category
                    Breakdown
                </h2>

                <div className="space-y-3">
                    {Object.entries(
                        data.categories
                    ).map(
                        (
                            [
                                category,
                                count,
                            ]
                        ) => (
                            <div
                                key={
                                    category
                                }
                                className="flex justify-between"
                            >
                                <span>
                                    {
                                        category
                                    }
                                </span>

                                <span>
                                    {
                                        count
                                    }
                                </span>
                            </div>
                        )
                    )}
                </div>
            </div>

            <div className="bg-white border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-4">
                    Issue Map
                </h2>

                <IssueMap
                    reports={
                        data.reports
                    }
                />
            </div>
        </div>
    );
}

function Card({
    title,
    value,
}) {
    return (
        <div className="border rounded-lg p-5">
            <h3 className="text-gray-500">
                {title}
            </h3>

            <p className="text-3xl font-bold mt-2">
                {value}
            </p>
        </div>
    );
}