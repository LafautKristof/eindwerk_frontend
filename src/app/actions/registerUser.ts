// app/actions/registerUser.ts

export async function registerUser(
    fd: FormData
): Promise<Record<string, string>> {
    let data: any;
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/register`,
            {
                method: "POST",
                body: fd,
                credentials: "include", // meestal nodig voor cookie-based auth / CSRF
            }
        );
        data = await res.json();
        if (res.status === 422) {
            return data.errors || {};
        }
        if (!res.ok) {
            console.error("Register request failed:", data);
            // fallback-foutveld
            return { _error: data.message || "Registratie mislukt" };
        }
        return {};
    } catch (e) {
        console.error("Netwerk- of parse-fout in registerUser:", e);
        return { _error: "Kan niet verbinden met server" };
    }
}
