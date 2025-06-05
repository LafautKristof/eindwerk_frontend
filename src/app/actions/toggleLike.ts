import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
export async function toggleLike(formData: FormData) {
    "use server";
    const token = (await cookies()).get("auth_token")?.value;
    const locationId = formData.get("locationId") as string;
    const userLikedValue = formData.get("userLiked") as string;
    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/location/${locationId}/like`,
        {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );

    if (!apiRes.ok) {
        console.error("Like toggle failed:", await apiRes.text());
    }
    console.log("Like toggle success:", await apiRes.text());

    revalidatePath(`/locations/${locationId}`);
}
