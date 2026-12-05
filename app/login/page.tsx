"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const LoginPage = () => {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        if (!email.trim() || !password) {
            setErrorMessage("Enter your email and password.");
            return;
        }
        if (!supabase) {
            setErrorMessage("Supabase is not configured.");
            return;
        }

        // Sign in, then go back to the movie list
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) setErrorMessage(error.message);
        else router.push("/");
    };

    const inputClass = "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm";

    return (
        <main className="flex min-h-screen flex-col items-center p-8 sm:p-16">
            <form onSubmit={handleSubmit} noValidate className="w-full max-w-sm space-y-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
                <input className={inputClass} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input className={inputClass} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}
                <button type="submit" className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                    Login
                </button>
            </form>
        </main>
    );
};

export default LoginPage;
