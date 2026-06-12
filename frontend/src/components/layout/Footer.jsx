import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t bg-white">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                    <h3 className="font-semibold text-gray-900">
                        CivicTrack
                    </h3>

                    <p className="text-sm text-gray-500">
                        Community Issue Reporting & Tracking System
                    </p>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-600">
                    <Link
                        href="/"
                        className="hover:text-blue-600"
                    >
                        Home
                    </Link>

                    <Link
                        href="/dashboard"
                        className="hover:text-blue-600"
                    >
                        Dashboard
                    </Link>

                    <Link
                        href="/report"
                        className="hover:text-blue-600"
                    >
                        Report Issue
                    </Link>
                </div>

                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} CivicTrack
                </p>
            </div>
        </footer>
    );
}