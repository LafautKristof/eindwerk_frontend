// lib/auth.ts
export async function getUserFromToken(token: string) {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/authenticate/me`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );
    if (!res.ok) {
        throw new Error("Invalid token");
    }
    return await res.json(); // je User-object
}
