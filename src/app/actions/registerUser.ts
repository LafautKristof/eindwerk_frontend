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
    if (!res.ok) {
        console.error("Register request failed:", body);
        if (res.status === 422) {
            const data = await res.json();
            console.log(data);
            return data.errors || {};
        }
        throw new Error("Registratie mislukt");
    }
    return {};
}
