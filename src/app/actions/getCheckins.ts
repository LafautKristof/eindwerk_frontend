// app/actions/getCheckins.ts

export async function getCheckins(page: number) {
    console.log("getCheckins");
    const res = await fetch(
        // `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/checkins?page=${page}`,
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/checkins?page=${page}`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!res.ok) throw new Error("Checkins ophalen mislukt");

    return res.json();
}
