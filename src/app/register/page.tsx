"use client";
import Link from "next/link";
import { registerUser } from "../actions/registerUser";
import { useActionState } from "react";
import type { Message } from "../type";
import { register } from "module";
import { useFormStatus } from "react-dom";
export default function RegisterPage() {
    const { pending } = useFormStatus();

    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded">
            <h1 className="text-2xl mb-4">Inloggen</h1>
            <form className="space-y-4" action={registerUser}>
                <div>
                    <label htmlFor="email" className="block font-medium">
                        E-mail
                    </label>
                    <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <div>
                    <label htmlFor="username" className="block font-medium">
                        Username
                    </label>
                    <input
                        type="text"
                        name="username"
                        id="username"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <div>
                    <label htmlFor="first_name" className="block font-medium">
                        Voornaam
                    </label>
                    <input
                        type="text"
                        name="first_name"
                        id="first_name"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <div>
                    <label htmlFor="last_name" className="block font-medium">
                        Familienaam
                    </label>
                    <input
                        type="text"
                        name="last_name"
                        id="last_name"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block font-medium">
                        Wachtwoord
                    </label>
                    <input
                        type="password"
                        name="password"
                        id="password"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <div>
                    <label
                        htmlFor="password_confirmation"
                        className="block font-medium"
                    >
                        Herhaal Wachtwoord
                    </label>
                    <input
                        type="password"
                        name="password_confirmation"
                        id="password_confirmation"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <div>
                    <label
                        htmlFor="profile_picture"
                        className="block font-medium"
                    >
                        Profiel Foto
                    </label>
                    <input
                        type="file"
                        name="profile_picture"
                        id="profile_picture"
                        accept="image/*"
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <button
                    type="submit"
                    disabled={pending}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {pending ? "Even wachten…" : "Register"}
                </button>
            </form>
            <div className="mt-6 flex justify-between text-sm">
                <Link href="/" className="text-blue-600 hover:underline">
                    Wachtwoord vergeten?
                </Link>
                <Link
                    href="/authenticatepage"
                    className="text-blue-600 hover:underline"
                >
                    Heb je al een account? Inloggen
                </Link>
            </div>
        </div>
    );
}
