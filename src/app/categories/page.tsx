// app/categories/page.tsx

import Link from "next/link";
export const dynamic = "force-dynamic";
// Definieer hier je type, passend bij wat Laravel terugstuurt
export interface Category {
    id: number;
    name: string;
    description?: string;
    color?: string;
}

async function getCategories(): Promise<Category[]> {
    const res = await fetch("/api/allCategories", { cache: "no-store" });

    if (!res.ok) {
        // HTTP-code van res.status (bv. 401, 404, 500)
        throw new Error(`Kon categorieën niet ophalen (status: ${res.status})`);
    }

    const data: Category[] = await res.json();
    return data;
}

export default async function CategoriesPage() {
    let categories: Category[] = [];

    try {
        categories = await getCategories();
    } catch (err) {
        console.error("Error in getCategories():", err);
        categories = [];
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Alle Categorieën</h1>

            {categories.length === 0 ? (
                <p className="text-gray-600">Geen categorieën gevonden.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/categories/${cat.id}`}
                            className="block p-4 rounded-lg shadow hover:shadow-lg transition-shadow bg-white"
                        >
                            <div className="flex items-center mb-2">
                                <span
                                    className="inline-block w-4 h-4 mr-2 rounded-full"
                                    style={{
                                        backgroundColor: cat.color || "#cccccc",
                                    }}
                                    aria-hidden="true"
                                />
                                <h2 className="text-xl font-semibold">
                                    {cat.name}
                                </h2>
                            </div>
                            {cat.description && (
                                <p className="text-gray-600 text-sm">
                                    {cat.description}
                                </p>
                            )}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
