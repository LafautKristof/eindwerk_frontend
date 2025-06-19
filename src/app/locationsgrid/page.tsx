export const dynamic = "force-dynamic";
import Link from "next/link";
import type { Location } from "../type";
import LocationDetailButton from "../components/Location/LocationDetailButton";
type PagedResponse = {
    data: Location[];
    total: number;
    page: number;
    per_page: number;
};

interface PageProps {
    searchParams: Promise<{ page?: string; limit?: string }>;
}
export default async function LocationsGridPage(props: PageProps) {
    const { page, limit } = await props.searchParams;
    const pageNum = Number(page) || 1;
    const perPage = Number(limit) || 10;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allLocations?limit=${perPage}&page=${pageNum}`,
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Kon locaties niet pagineren");
    }
    const pagedResult: PagedResponse = await res.json();
    return (
        <div className="bg-background min-h-screen mb-30">
            <div className="mx-auto px-4 py-8 max-w-screen-lg">
                <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
                    Locaties (Pagina {pagedResult.page} van{" "}
                    {Math.ceil(pagedResult.total / pagedResult.per_page)})
                </h1>
                <div
                    className="grid grid-cols-2 gap-4
                        sm:grid-cols-3 sm:gap-6
                        md:grid-cols-4 md:gap-8"
                >
                    {pagedResult.data.map((loc) => (
                        <LocationDetailButton key={loc.id} location={loc} />
                    ))}
                </div>
                {/* <Pagination
                    currentPage={pagedResult.page}
                    totalItems={pagedResult.total}
                    perPage={pagedResult.per_page}
                    basePath="/locationsgrid"
                /> */}
            </div>
        </div>
    );
}
