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
        console.log("Registratie fout:", res.status, res.statusText);
        if (res.status === 422) {
            const data = await res.json();
            return data.errors || {};
        }
        throw new Error("Registratie mislukt");
    }
    return {};
}
