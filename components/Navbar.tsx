'use client';

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-gray-800 text-white py-3">
            <div className="flex">
                <div className="flex-1">
                    <Link href="/" className="p-4">Home</Link>
                </div>
            </div>
        </nav>
    )
}