// app/categories/page.tsx

import CategorieDetailButton from "../components/CategorieDetailButton";
import type { Category } from "@/app/type";
// Definieer hier je type, passend bij wat Laravel terugstuurt

export const dynamic = "force-dynamic";
export default async function CategoriesPage() {
    const baseUrl = process.env.NEXT_PUBLIC_FRONTEND_URL;
    const res = await fetch(`${baseUrl}/api/allCategories`, {
        cache: "no-cache",
    });

    console.log(`${baseUrl}/api/allCategories`);
    if (!res.ok) {
        throw new Error("Failed to fetch categories");
    }

    const categories: Category[] = await res.json();
    console.log(categories);

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Alle Categorieën</h1>

            {categories.length === 0 ? (
                <p className="text-gray-600">Geen categorieën gevonden.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {categories.map((cat) => (
                        <CategorieDetailButton key={cat.id} category={cat} />
                    ))}
                </div>
            )}
        </div>
    );
}
