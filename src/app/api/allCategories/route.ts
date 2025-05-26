import { Category } from "../../type";
import { NextResponse } from "next/server";

export async function GET() {
    const resp = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allCategories`
    );
    const data: Response[] = await resp.json();
    const allCategories: Category[] = await Promise.all(
        data.map((response) => response.json())
    );
    return NextResponse.json(allCategories);
}
