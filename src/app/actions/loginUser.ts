// app/actions/loginUser.ts
"use server";
import { cookies } from "next/headers";
type Message = {
    type: "success" | "error";
    message: string;
};
export async function loginUser(_: any, fd: FormData): Promise<Message> {
    const email = fd.get("email") as string;
    const password = fd.get("password") as string;
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        }
    );
    if (res.ok) {
        const { token } = await res.json();
        (await cookies()).set({
            name: "auth_token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });
        return { type: "success", message: "Login succesvol" };
    }
    return { type: "error", message: "Login mislukt: foutieve gegevens" };
}
