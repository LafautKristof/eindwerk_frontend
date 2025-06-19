"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function sendLoginRequest(email: string, password: string) {
    // console.log("email", email);
    // // console.log("password", password);
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        }
    );
    if (res.ok) {
        const { token } = await res.json();
        // const authRes = await fetch(
        //     `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/authenticate`,
        //     {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify({ token }),
        //     }
        // );
        (await cookies()).set({
            name: "auth_token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 dagen
        });
        redirect("/dashboard");
    } else if (!res.ok) {
        const txt = await res.text();
        console.error("Login request failed:", txt);
        throw new Error("Login mislukt function");
    }
}

export async function loginUser(fd: FormData): Promise<void> {
    //console.log("fd in loginUser", fd);
    const email = fd.get("email") as string;
    const password = fd.get("password") as string;
    // console.log("email", email);
    //console.log("password", password);

    await sendLoginRequest(email, password);
}
// catch (e) {
//     console.error("Login request failed:", e);
//     throw new Error("Login mislukt action");
// }
