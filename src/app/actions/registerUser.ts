"use server";

import { redirect } from "next/navigation";

export async function registerUser(formData: FormData) {
    const email = formData.get("email")?.toString();
    const name = formData.get("username")?.toString();
    const password = formData.get("password")?.toString();
    const confirm = formData.get("password_confirmation")?.toString();
    const first_name = formData.get("first_name")?.toString();
    const last_name = formData.get("last_name")?.toString();
    const path_image_profile = formData.get("profile_picture") as File | null;

    // Simpele validatie
    if (
        !email ||
        !name ||
        !password ||
        password !== confirm ||
        !first_name ||
        !last_name
    ) {
        throw new Error("Ongeldige invoer");
    }
    const backendData = new FormData();
    backendData.append("email", email);
    backendData.append("name", name);
    backendData.append("password", password);
    backendData.append("password_confirmation", confirm);
    backendData.append("first_name", first_name);
    backendData.append("last_name", last_name);

    if (path_image_profile)
        backendData.append("path_image_profile", path_image_profile);
    // console.log(backendData);
    // console.log(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/register`);
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/register`,
        {
            method: "POST",
            body: backendData,
            cache: "no-store",
            credentials: "include",
        }
    );
    if (!res.ok) {
        throw new Error("Registratie mislukt");
    }
    redirect("/login");
}
