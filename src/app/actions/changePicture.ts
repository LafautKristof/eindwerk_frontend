"use server";
import type { User } from "@/app/type";
import { revalidateTag } from "next/cache";
export async function sendChangePictureRequest(
    formData: FormData
): Promise<User> {
    const { cookies } = await import("next/headers");
    const { revalidatePath } = await import("next/cache");

    const token = (await cookies()).get("auth_token")?.value;
    // console.log("token in changePicture", token);
    // console.log("formData in changePicture", formData);
    if (!token) throw new Error("Niet ingelogd");
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/changeprofilepicture`,

        {
            method: "POST",
            body: formData,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    if (!res.ok) {
        const txt = await res.text();
        console.error("Register request failed:", txt);
        throw new Error("Registreren mislukt");
    }
    const updatedUser: User = await res.json();

    // console.log("🔄 updatedUser from server:", updatedUser);

    return updatedUser;
}
export async function changePicture(fd: FormData): Promise<User> {
    const path_image_profile = fd.get("path_image_profile") as File | null;
    // console.log("path_image_profile", path_image_profile);
    if (!path_image_profile) {
        throw new Error("Niet ingelogd");
    }

    const formData = new FormData();
    formData.append("path_image_profile", path_image_profile);

    return await sendChangePictureRequest(formData);
}
