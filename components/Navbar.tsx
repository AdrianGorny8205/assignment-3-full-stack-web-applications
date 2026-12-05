"use client";

import Link from "next/link";
import useAuth from "@/lib/useAuth";
import { supabase } from "@/lib/supabase";

const Navbar = () => {
    const isAdmin = useAuth();

    return (
        <header className="bg-gray-600 border-b border-slate-50 w-full">
            <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="text-lg font-bold text-black">Movie list</Link>
                {isAdmin ? (
                    <button onClick={() => supabase?.auth.signOut()} className="text-sm font-semibold text-black hover:underline">
                        Logout
                    </button>
                ) : (
                    <Link href="/login" className="text-sm font-semibold text-black hover:underline">
                        Admin Login
                    </Link>
                )}
            </div>
        </header>
    );
};

export default Navbar;
