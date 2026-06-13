"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import api from "@/lib/api";

import AdminRoute from "@/components/AdminRoute";

export default function AdminPage() {
    const [reports, setReports] = useState([]);

    const [loading, setLoading] = useState(true);

    const [category, setCategory] = useState("");

    const [status, setStatus] = useState("");

    const loadReports = async () => {
        try {
            setLoading(true);

            const res = await api.get("/admin/reports", {
                params: {
                    category,
                    status,
                },
            });

            setReports(res.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReports();
    }, [category, status]);

    const stats = useMemo(() => {
        return {
            total: reports.length,

            pending: reports.filter(
                (report) =>
                    report.status === "Pending" ||
                    report.status === "Assigned" ||
                    report.status === "In Progress",
            ).length,

            resolved: reports.filter((report) => report.status === "Resolved").length,

            escalated: reports.filter((report) => report.isEscalated).length,
        };
    }, [reports]);

    return (
        <AdminRoute>
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}

                <div className="mb-8">
                    <h1 className="text-3xl font-semibold">Admin Dashboard</h1>

                    <p className="text-gray-500 mt-1">
                        Manage complaints, update statuses, and monitor issue resolution.
                    </p>
                </div>

                {/* Stats */}

                <div className="grid md:grid-cols-4 gap-5 mb-8">
                    <StatCard title="Total Reports" value={stats.total} />

                    <StatCard title="Pending" value={stats.pending} color="yellow" />

                    <StatCard title="Resolved" value={stats.resolved} color="green" />

                    <StatCard title="Escalated" value={stats.escalated} color="red" />
                </div>

                {/* Filters */}

                <div className="bg-white border rounded-2xl p-5 mb-8">
                    <h2 className="font-semibold mb-4">Filters</h2>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Category</label>

                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                <option value="">All Categories</option>

                                <option>Garbage</option>

                                <option>Pothole</option>

                                <option>Streetlight</option>

                                <option>Open Manhole</option>

                                <option>Encroachment</option>

                                <option>Public Safety</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Status</label>

                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                <option value="">All Status</option>

                                <option>Pending</option>

                                <option>Assigned</option>

                                <option>In Progress</option>

                                <option>Resolved</option>

                                <option>Closed</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Reports */}

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-64 bg-gray-100 rounded-2xl animate-pulse"
                            />
                        ))}
                    </div>
                ) : reports.length === 0 ? (
                    <div className="bg-white border rounded-2xl p-12 text-center text-gray-500">
                        No complaints found.
                    </div>
                ) : (
                    <div className="space-y-6">
                        {reports.map((report) => (
                            <AdminCard
                                key={report._id}
                                report={report}
                                refresh={loadReports}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AdminRoute>
    );
}

function StatCard({ title, value, color = "blue" }) {
    const colors = {
        blue: "bg-blue-50 text-blue-700",
        green: "bg-green-50 text-green-700",
        yellow: "bg-yellow-50 text-yellow-700",
        red: "bg-red-50 text-red-700",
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
function AdminCard({ report, refresh }) {
    const [newStatus, setNewStatus] = useState(report.status);
    const [ward, setWard] = useState(report.ward || "");
    const [note, setNote] = useState("");
    const [visibilityStatus, setVisibilityStatus] = useState(report.visibilityStatus || "")

    const [proofImage, setProofImage] = useState("");

    const [preview, setPreview] = useState("");

    const [loading, setLoading] = useState(false);

    const uploadImage = async (file) => {
        const data = new FormData();

        data.append("file", file);

        data.append(
            "upload_preset",
            process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
        );

        const res = await fetch(
            `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
                method: "POST",
                body: data,
            },
        );

        const uploaded = await res.json();

        return uploaded.secure_url;
    };

    const updateStatus = async () => {
        try {
            setLoading(true);
            const rejectionStatuses = ["Rejected", "False Report", "Spam"];

            if (rejectionStatuses.includes(newStatus) && !note.trim()) {
                return toast.error("Reason is required");
            }
            await api.put(`/admin/reports/${report._id}`, {
                status: newStatus,
                note,
                proofImage,
                ward,
                visibilityStatus,
            });

            toast.success("Complaint updated");

            refresh();
        } catch {
            toast.error("Update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white border rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
                {/* Left */}

                <div>
                    <img
                        src={report.imageUrl}
                        alt=""
                        className="w-full h-full object-cover min-h-80"
                    />
                </div>

                {/* Right */}

                <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 rounded-lg bg-gray-100 text-sm">
                            {report.category}
                        </span>

                        <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-sm">
                            {report.status}
                        </span>

                        {report.isEscalated && (
                            <span className="px-3 py-1 rounded-lg bg-red-100 text-red-700 text-sm">
                                Escalated ({report.escalationLevel})
                            </span>
                        )}
                    </div>

                    <h2 className="text-xl font-semibold">{report.title}</h2>

                    <p className="mt-3 text-gray-600">{report.description}</p>

                    <div className="grid grid-cols-2 gap-3 mt-5">
                        <InfoItem label="Supporters" value={report.supportCount || 0} />

                        <InfoItem
                            label="Reporter"
                            value={
                                report.anonymous
                                    ? "Anonymous"
                                    : report?.createdBy?.name || "Citizen"
                            }
                        />

                        <InfoItem label="Current Status" value={report.status} />

                        <InfoItem label="Category" value={report.category} />
                    </div>

                    <hr className="my-6" />

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Ward</label>

                            <select
                                value={ward}
                                onChange={(e) => setWard(e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-3"
                            >
                                <option value="">Select Ward</option>

                                <option>Ward 1</option>

                                <option>Ward 2</option>

                                <option>Ward 3</option>

                                <option>Ward 4</option>

                                <option>Ward 5</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Update Status
                            </label>

                            <select
                                value={newStatus}
                                onChange={(e) => setNewStatus(e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                <option>Pending</option>

                                <option>Assigned</option>

                                <option>In Progress</option>

                                <option>Resolved</option>

                                <option>Closed</option>

                                <option>False Report</option>

                                <option>Spam</option>
                            </select>
                        </div>
                        <label className="block text-sm font-medium mb-2">Visibility Status</label>
                        <select
                            value={visibilityStatus}
                            onChange={(e) => setVisibilityStatus(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option>Pending Review</option>

                            <option>Approved</option>

                            <option>Rejected</option>
                        </select>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Resolution Note
                            </label>

                            <textarea
                                rows={4}
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Add remarks, actions taken, or resolution details..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Resolution Proof
                            </label>

                            <input
                                type="file"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer"
                                onChange={async (e) => {
                                    const file = e.target.files[0];

                                    if (!file) return;

                                    setPreview(URL.createObjectURL(file));

                                    const url = await uploadImage(file);

                                    setProofImage(url);
                                }}
                            />

                            {preview && (
                                <img
                                    src={preview}
                                    alt=""
                                    className="mt-3 w-40 rounded-xl border"
                                />
                            )}
                        </div>

                        <button
                            onClick={updateStatus}
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? "Updating..." : "Update Complaint"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InfoItem({ label, value }) {
    return (
        <div className="border rounded-xl p-3">
            <p className="text-xs text-gray-500">{label}</p>

            <p className="font-medium mt-1">{value}</p>
        </div>
    );
}
