"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import api from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ReportPage() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const [image, setImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "",
        anonymous: false,
    });

    const uploadImage = async () => {
        const data = new FormData();

        data.append("file", image);

        data.append(
            "upload_preset",
            process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
        );

        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

        const res = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
            {
                method: "POST",
                body: data,
            },
        );

        const uploaded = await res.json();

        return uploaded.secure_url;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            if (!image) {
                toast.error("Please upload an image");

                return;
            }

            const imageUrl = await uploadImage();

            navigator.geolocation.getCurrentPosition(async (position) => {
                const latitude = position.coords.latitude;

                const longitude = position.coords.longitude;

                const res = await api.post("/reports", {
                    ...form,
                    imageUrl,
                    latitude,
                    longitude,
                });

                if (res.data.duplicate) {
                    toast.success("Existing complaint supported");

                    return router.push("/my-reports");
                }

                toast.success("Complaint submitted successfully");

                router.push("/my-reports");
            });
        } catch {
            toast.error("Failed to submit complaint");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProtectedRoute>
            <div className="max-w-3xl mx-auto p-6">
                <div className="bg-white border rounded-2xl p-8">
                    <div className="mb-8">
                        <h1 className="text-2xl font-semibold">Report Issue</h1>

                        <p className="text-gray-500 mt-2">
                            Submit details about a civic issue in your area.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Issue Title
                            </label>

                            <input
                                value={form.title}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        title: e.target.value,
                                    })
                                }
                                placeholder="Briefly describe the issue"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Description
                            </label>

                            <textarea
                                rows={5}
                                value={form.description}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        description: e.target.value,
                                    })
                                }
                                placeholder="Provide more details about the issue"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Category</label>

                            <select
                                value={form.category}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        category: e.target.value,
                                    })
                                }
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                <option value="">Select category</option>

                                <option>Garbage</option>

                                <option>Pothole</option>

                                <option>Streetlight</option>

                                <option>Open Manhole</option>

                                <option>Encroachment</option>

                                <option>Public Safety</option>

                                <option>Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Upload Photo
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 cursor-pointer"
                                onChange={(e) => {
                                    const file = e.target.files[0];

                                    setImage(file);

                                    if (file) {
                                        setPreview(URL.createObjectURL(file));
                                    }
                                }}
                            />

                            {preview && (
                                <img
                                    src={preview}
                                    alt=""
                                    className="mt-4 h-48 w-full object-cover rounded-xl border"
                                />
                            )}
                        </div>

                        <div className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={form.anonymous}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        anonymous: e.target.checked,
                                    })
                                }
                                className="cursor-pointer"
                            />

                            <label className="text-sm text-gray-700">
                                Submit anonymously
                            </label>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700">
                            Your current location will be captured automatically when the
                            report is submitted.
                        </div>
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
                            Reports targeting individuals,
                            communities, vendors, or private
                            disputes may be rejected.
                            CivicTrack is intended only for
                            genuine public infrastructure and
                            safety issues.
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? "Submitting Complaint..." : "Submit Complaint"}
                        </button>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
