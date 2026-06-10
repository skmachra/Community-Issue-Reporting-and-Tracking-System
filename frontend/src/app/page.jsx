"use client";

import { useAuth } from "@/context/AuthContext";

export default function Home() {
    const { user, logout } =
        useAuth();

    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-4">
            <h1 className="text-5xl font-bold">
                CivicTrack
            </h1>

            {user ? (
                <>
                    <h2>
                        Welcome{" "}
                        {user.name}
                    </h2>

                    <p>
                        Role:{" "}
                        {user.role}
                    </p>

                    <a
    href="/report"
    className="underline"
>
    Report Issue
</a>

<a
    href="/my-reports"
    className="underline"
>
    My Reports
</a>
<a
    href="/dashboard"
    className="underline"
>
    Public Dashboard
</a>

                    <button
                        onClick={
                            logout
                        }
                        className="bg-red-500 text-white px-5 py-2 rounded"
                    >
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <a
                        href="/login"
                        className="underline"
                    >
                        Login
                    </a>

                    <a
                        href="/register"
                        className="underline"
                    >
                        Register
                    </a>
                </>
            )}
        </main>
    );
}