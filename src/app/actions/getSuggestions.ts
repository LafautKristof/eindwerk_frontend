// app/actions/getSuggestions.ts

export async function getSuggestions() {
    console.log("getSuggestions");
    const res = await fetch(
        // `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/suggestions`,
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/suggestions`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Suggesties ophalen mislukt");
    }

    return res.json();
}
