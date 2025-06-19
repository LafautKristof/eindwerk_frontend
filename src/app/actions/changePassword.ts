"use server";
export async function sendChangePasswordRequest(fd: FormData) {
    const { cookies } = await import("next/headers");
    const { revalidatePath } = await import("next/cache");
    const token = (await cookies()).get("auth_token")?.value;

    if (!token) {
        throw new Error("Niet ingelogd");
    }
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/changepassword`,
        {
            method: "POST",
            body: fd,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    // console.log("res in changePicture", res);
    if (!res.ok) {
        const txt = await res.text();
        console.error("Register request failed:", txt);
        throw new Error("Registreren mislukt");
    }
}

export async function changePassword(fd: FormData): Promise<void> {
    const currentPassword = fd.get("currentPassword") as string;
    const newPassword = fd.get("newPassword") as string;
    const confirmPassword = fd.get("confirmPassword") as string;

    if (newPassword !== confirmPassword) {
        alert("Nieuw wachtwoord en bevestiging komen niet overeen.");
        return;
    }

    await sendChangePasswordRequest(fd);
}
