"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import api from "@/lib/api";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function ReportPage() {
    const router =
        useRouter();

    const [loading, setLoading] =
        useState(false);

    const [image, setImage] =
        useState(null);

    const [form, setForm] =
        useState({
            title: "",
            description: "",
            category: "",
            anonymous: false,
        });

    const uploadImage =
        async () => {
            const data =
                new FormData();

            data.append(
                "file",
                image
            );

            data.append(
                "upload_preset",
                process.env
                    .NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
            );
            const cloudName =
                process.env
                    .NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

            const res =
                await fetch(
                    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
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

    const handleSubmit =
        async (e) => {
            e.preventDefault();

            try {
                setLoading(true);

                if (!image) {
                    return toast.error(
                        "Upload image"
                    );
                }

                const imageUrl =
                    await uploadImage();

                navigator.geolocation.getCurrentPosition(
                    async (
                        position
                    ) => {
                        const latitude =
                            position
                                .coords
                                .latitude;

                        const longitude =
                            position
                                .coords
                                .longitude;

                        await api.post(
                            "/reports",
                            {
                                ...form,
                                imageUrl,
                                latitude,
                                longitude,
                            }
                        );

                        toast.success(
                            "Complaint Submitted"
                        );

                        router.push(
                            "/my-reports"
                        );
                    }
                );
            } catch (error) {
                toast.error(
                    "Failed to submit"
                );
            } finally {
                setLoading(false);
            }
        };

    return (
        <ProtectedRoute>
            <div className="max-w-2xl mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">
                    Report Issue
                </h1>

                <form
                    onSubmit={
                        handleSubmit
                    }
                    className="space-y-4"
                >
                    <input
                        placeholder="Title"
                        className="w-full border p-3 rounded"
                        value={
                            form.title
                        }
                        onChange={(
                            e
                        ) =>
                            setForm({
                                ...form,
                                title:
                                    e
                                        .target
                                        .value,
                            })
                        }
                    />

                    <textarea
                        placeholder="Description"
                        className="w-full border p-3 rounded"
                        value={
                            form.description
                        }
                        onChange={(
                            e
                        ) =>
                            setForm({
                                ...form,
                                description:
                                    e
                                        .target
                                        .value,
                            })
                        }
                    />

                    <select
                        className="w-full border p-3 rounded"
                        value={
                            form.category
                        }
                        onChange={(
                            e
                        ) =>
                            setForm({
                                ...form,
                                category:
                                    e
                                        .target
                                        .value,
                            })
                        }
                    >
                        <option value="">
                            Select Category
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

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(
                            e
                        ) =>
                            setImage(
                                e
                                    .target
                                    .files[0]
                            )
                        }
                    />

                    <label className="flex gap-2">
                        <input
                            type="checkbox"
                            checked={
                                form.anonymous
                            }
                            onChange={(
                                e
                            ) =>
                                setForm(
                                    {
                                        ...form,
                                        anonymous:
                                            e
                                                .target
                                                .checked,
                                    }
                                )
                            }
                        />

                        Anonymous
                        Report
                    </label>

                    <button
                        disabled={
                            loading
                        }
                        className="bg-black text-white px-6 py-3 rounded"
                    >
                        {loading
                            ? "Submitting..."
                            : "Submit"}
                    </button>
                </form>
            </div>
        </ProtectedRoute>
    );
}