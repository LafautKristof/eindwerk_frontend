//app/api/suggestions/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function GET(req: NextRequest) {
    const token = (await cookies()).get("auth_token")?.value;
    console.log("token in suggestions", token);
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/suggestions`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );
    const data = await res.json();
    return NextResponse.json(data);
}
