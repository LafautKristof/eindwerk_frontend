// app/actions/getProfile.ts

export async function getProfile() {
    console.log("getProfile");
    const res = await fetch(
        // `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/profile`,
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/profile`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!res.ok) throw new Error("Profiel ophalen mislukt");
    return await res.json();
}
