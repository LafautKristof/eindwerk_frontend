// app/actions/registerUser.ts

export async function registerUser(
    fd: FormData
): Promise<Record<string, string>> {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/register`,
        {
            method: "POST",
            body: fd,
        }
    );
    const body = await res.json();
    console.log("✅ Laravel response:", res.status, body);

    if (!res.ok) {
        console.log("Registratie fout:", res.status, res.statusText);
        if (res.status === 422) {
            const data = await res.json();
            return data.errors || {}; // Laravel stuurt errors in 'errors'
        }
        throw new Error("Registratie mislukt");
    }

    return {}; // Geen fouten
}
