// app/categories/page.tsx

import CategorieDetailButton from "../components/CategorieDetailButton";
import type { Category } from "@/app/type";
export const dynamic = "force-dynamic";
import FlippingCategoryCard from "../components/FlippingCategoryCard";
export default async function CategoriesPage() {
    const baseUrl = process.env.NEXT_PUBLIC_FRONTEND_URL;
    const res = await fetch(`${baseUrl}/api/allCategories`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch categories");
    }

    const categories: Category[] = await res.json();
    // console.log("categories", categories);
    return (
        <div className="bg-background min-h-screen mb-30 mt-6">
            <div className="max-w-4xl mx-auto ml-4 mt-8 mb-12 px-4">
                <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-4">
                    Alle Categorieën
                </h1>
                <p className="text-gray-600 text-center dark:text-gray-300 text-base md:text-lg">
                    Verken de verschillende soorten erfgoed in België. Elke
                    categorie bevat unieke locaties waar je kunt inchecken,
                    foto's delen en meer ontdekken.
                </p>
            </div>
            <div className="mx-auto px-4 py-8 max-w-screen-lg">
                <p className="font-bold italic text-center pb-4">
                    Klik op de gekleurde bol om meer details over een categorie
                    te bekijken.
                </p>
                <div
                    className="grid grid-cols-2 gap-4
                        sm:grid-cols-3 sm:gap-6
                        md:grid-cols-4 md:gap-8"
                >
                    {categories.map((cat) => (
                        <FlippingCategoryCard key={cat.id} category={cat} />
                    ))}
                </div>
            </div>
        </div>
    );
}
