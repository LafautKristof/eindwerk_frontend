import { Category } from "../../type";
import { NextResponse } from "next/server";

export async function GET() {
    const resp = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allCategories`
    );

    const allCategories: Category[] = await resp.json();
    return NextResponse.json(allCategories);
}
