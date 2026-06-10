"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

export default function AdminRoute({
    children,
}) {
    const router = useRouter();

    const { user, loading } =
        useAuth();

    useEffect(() => {
        if (
            !loading &&
            (!user ||
                user.role !==
                    "admin")
        ) {
            router.push("/");
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                Loading...
            </div>
        );
    }

    if (
        !user ||
        user.role !== "admin"
    )
        return null;

    return children;
}