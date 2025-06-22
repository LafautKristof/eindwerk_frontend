// app/actions/getPhotos.ts

export async function getPhotos(page: number) {
    console.log("getPhotos");
    const res = await fetch(
        // `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/photos?page=${page}`,
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/photos?page=${page}`,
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
