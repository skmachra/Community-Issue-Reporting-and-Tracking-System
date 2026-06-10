"use client";

import {
    useEffect,
    useState,
} from "react";

import toast from "react-hot-toast";

import api from "@/lib/api";

import AdminRoute from "@/components/AdminRoute";

export default function AdminPage() {
    const [reports, setReports] =
        useState([]);

    const [category, setCategory] =
        useState("");

    const [status, setStatus] =
        useState("");

    const loadReports =
        async () => {
            const res =
                await api.get(
                    "/admin/reports",
                    {
                        params: {
                            category,
                            status,
                        },
                    }
                );

            setReports(
                res.data
            );
        };

    useEffect(() => {
        loadReports();
    }, [category, status]);

    return (
        <AdminRoute>
            <div className="max-w-7xl mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">
                    Admin Dashboard
                </h1>

                <div className="flex gap-4 mb-6">
                    <select
                        value={
                            category
                        }
                        onChange={(
                            e
                        ) =>
                            setCategory(
                                e
                                    .target
                                    .value
                            )
                        }
                        className="border p-2"
                    >
                        <option value="">
                            All Categories
                        </option>

                        <option>
                            Garbage
                        </option>

                        <option>
                            Pothole
                        </option>

                        <option>
                            Streetlight
                        </option>

                        <option>
                            Open
                            Manhole
                        </option>

                        <option>
                            Encroachment
                        </option>

                        <option>
                            Public
                            Safety
                        </option>
                    </select>

                    <select
                        value={
                            status
                        }
                        onChange={(
                            e
                        ) =>
                            setStatus(
                                e
                                    .target
                                    .value
                            )
                        }
                        className="border p-2"
                    >
                        <option value="">
                            All Status
                        </option>

                        <option>
                            Pending
                        </option>

                        <option>
                            Assigned
                        </option>

                        <option>
                            In
                            Progress
                        </option>

                        <option>
                            Resolved
                        </option>

                        <option>
                            Closed
                        </option>
                    </select>
                </div>

                <div className="grid gap-5">
                    {reports.map(
                        (
                            report
                        ) => (
                            <AdminCard
                                key={
                                    report._id
                                }
                                report={
                                    report
                                }
                                refresh={
                                    loadReports
                                }
                            />
                        )
                    )}
                </div>
            </div>
        </AdminRoute>
    );
}

function AdminCard({
    report,
    refresh,
}) {
    const [newStatus, setNewStatus] =
        useState(
            report.status
        );

    const [note, setNote] =
        useState("");

    const [proofImage, setProofImage] =
        useState("");

    const uploadImage =
        async (file) => {
            const data =
                new FormData();

            data.append(
                "file",
                file
            );

            data.append(
                "upload_preset",
                process.env
                    .NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
            );

            const res =
                await fetch(
                    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
                    {
                        method:
                            "POST",
                        body: data,
                    }
                );

            const uploaded =
                await res.json();

            return uploaded.secure_url;
        };

    const updateStatus =
        async () => {
            try {
                await api.put(
                    `/admin/reports/${report._id}`,
                    {
                        status:
                            newStatus,
                        note,
                        proofImage,
                    }
                );

                toast.success(
                    "Updated"
                );

                refresh();
            } catch {
                toast.error(
                    "Failed"
                );
            }
        };

    return (
        <div className="border rounded-lg p-5">
            <div className="grid md:grid-cols-2 gap-5">
                <img
                    src={
                        report.imageUrl
                    }
                    alt=""
                    className="rounded-lg"
                />

                <div>
                    <h2 className="text-xl font-bold">
                        {
                            report.title
                        }
                    </h2>

                    <p>
                        {
                            report.description
                        }
                    </p>

                    <div className="mt-3">
                        {
                            report.category
                        }
                    </div>

                    <div className="mt-4">
                        <select
                            value={
                                newStatus
                            }
                            onChange={(
                                e
                            ) =>
                                setNewStatus(
                                    e
                                        .target
                                        .value
                                )
                            }
                            className="border p-2 w-full"
                        >
                            <option>
                                Pending
                            </option>

                            <option>
                                Assigned
                            </option>

                            <option>
                                In
                                Progress
                            </option>

                            <option>
                                Resolved
                            </option>

                            <option>
                                Closed
                            </option>
                        </select>
                    </div>

                    <textarea
                        placeholder="Note"
                        className="border p-2 w-full mt-3"
                        value={
                            note
                        }
                        onChange={(
                            e
                        ) =>
                            setNote(
                                e
                                    .target
                                    .value
                            )
                        }
                    />

                    <input
                        type="file"
                        className="mt-3"
                        onChange={async (
                            e
                        ) => {
                            const url =
                                await uploadImage(
                                    e
                                        .target
                                        .files[0]
                                );

                            setProofImage(
                                url
                            );
                        }}
                    />

                    <button
                        onClick={
                            updateStatus
                        }
                        className="mt-4 bg-black text-white px-4 py-2 rounded"
                    >
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
}