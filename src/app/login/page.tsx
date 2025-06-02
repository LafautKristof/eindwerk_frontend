// géén "use client" hier

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export default async function LoginPage() {
    const token = (await cookies()).get("auth_token")?.value;

    // 2) Als er een token is, redirect direct naar /dashboard
    if (token) {
        // Je kunt hier eventueel nog een server‐side fetch doen om te controleren of de token
        // écht geldig is, maar vaak volstaat “als er een token staat”:
        return redirect("/dashboard");
    }
    return (
        <div className="max-w-sm mx-auto mt-24 p-6 border rounded">
            <h1 className="text-2xl font-bold mb-6">Inloggen</h1>

            {/* Let op: géén method of encType */}
            <form
                action="/api/authenticate"
                method="post"
                className="space-y-4"
            >
                <div>
                    <label htmlFor="email" className="block font-medium">
                        E-mail
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block font-medium">
                        Wachtwoord
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        className="w-full border px-2 py-1 rounded"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Inloggen
                </button>
            </form>
        </div>
    );
}
