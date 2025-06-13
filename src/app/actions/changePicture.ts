"use server";

export async function sendChangePictureRequest(formData: FormData) {
    const { cookies } = await import("next/headers");
    const { revalidatePath } = await import("next/cache");

    const token = (await cookies()).get("auth_token")?.value;
    console.log("token in changePicture", token);
    console.log("formData in changePicture", formData);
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
    console.log("res in changePicture", res);
    if (!res.ok) {
        const txt = await res.text();
        console.error("Register request failed:", txt);
        throw new Error("Registreren mislukt");
    }
}
export async function changePicture(fd: FormData): Promise<void> {
    const path_image_profile = fd.get("path_image_profile") as File | null;
    console.log("path_image_profile", path_image_profile);

    if (path_image_profile) {
        const formData = new FormData();
        formData.append("path_image_profile", path_image_profile);

        await sendChangePictureRequest(formData);
    }
}
