// app/categories/page.tsx

import CategorieDetailButton from "../components/CategorieDetailButton";
import type { Category } from "@/app/type";
export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
    const baseUrl = process.env.NEXT_PUBLIC_FRONTEND_URL;
    const res = await fetch(`${baseUrl}/api/allCategories`, {
        cache: "force-cache",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch categories");
    }

    const categories: Category[] = await res.json();
    console.log("categories", categories);
    return (
        <div className="bg-background min-h-screen mb-30">
            <div className="mx-auto px-4 py-8 max-w-screen-lg">
                <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
                    Alle Categorieën
                </h1>

                <div
                    className="grid grid-cols-2 gap-4
                        sm:grid-cols-3 sm:gap-6
                        md:grid-cols-4 md:gap-8"
                >
                    {categories.map((cat) => (
                        <div key={cat.id}>
                            <CategorieDetailButton category={cat} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
