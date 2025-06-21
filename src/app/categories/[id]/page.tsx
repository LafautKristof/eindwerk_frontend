// import PhotoGallery from "@/app/components/PhotoGallery"; // client component
"use server";
import type { Category } from "@/app/type";
import PhotoGallery from "@/app/components/PhotoGallery";
import Pagination from "@/app/components/Pagination";
import PaginationButtons from "@/app/components/Dashboard/PaginationButton";

export default async function CategoryDetailPage({
    params,
}: {
    params: Promise<{ id: number }>;
}) {
    const { id } = await params;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categories/${id}/photos`,
        {
            cache: "no-store",
        }
    );
    // console.log(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categories/${id}`);
    if (!res.ok) return "pech";

    const category = await res.json();
    console.log("categeory????", category);
    return (
        <>
            <div className="max-w-4xl mx-auto ml-4 mt-8 mb-12 px-4">
                <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-4">
                    Verken deze categorie
                </h1>
                <p className="text-gray-600 text-center dark:text-gray-300 text-base md:text-lg">
                    Ontdek foto's die op deze locatie zijn genomen door onze
                    community. Klik op een afbeelding om ze groter te bekijken
                    en de details van de maker en locatie te zien.
                </p>
            </div>
            <div className="max-w-6xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-2 text-center">
                    {category.name}
                </h1>
                <p className="text-center text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto">
                    {category.description}
                </p>

                <PhotoGallery
                    initialPhotos={category.photos.data}
                    pagination={{
                        currentPage: category.photos.current_page,
                        lastPage: category.photos.last_page,
                    }}
                    categoryId={parseInt(category.id)}
                />
            </div>
            <PaginationButtons
                currentPage={category.photos.current_page}
                lastPage={category.photos.last_page}
                tab="categories"
                sub={id.toString()}
            />
        </>
    );
}
