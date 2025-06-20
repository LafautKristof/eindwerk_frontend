"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

type LoginResponse = {
    success: boolean;
};
// app/actions/loginUser.ts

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

// export async function loginUser(
//     initialState: Message,
//     fd: FormData
// ): Promise<Message> {
//     //console.log("fd in loginUser", fd);
//     const email = fd.get("email") as string;
//     const password = fd.get("password") as string;
//     // console.log("email", email);
//     //console.log("password", password);

//     await sendLoginRequest(email, password);
//     return {
//         type: "success",
//         message: "Login succesvol",
//     };
// }
// catch (e) {
//     console.error("Login request failed:", e);
//     throw new Error("Login mislukt action");
// }
