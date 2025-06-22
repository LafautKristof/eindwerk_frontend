// app/actions/getEchoToken.ts
"use server";

import { cookies } from "next/headers";

export async function getEchoToken() {
    const token = (await cookies()).get("auth_token")?.value;
    console.log("token in getEchoToken", token);
    if (!token) return null;

    return token;
}
