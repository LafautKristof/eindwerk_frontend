export const dynamic = "force-dynamic";
import Link from "next/link";
import type { Location } from "../type";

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
    console.log(pageNum, perPage);
    // Roep je Next.js API-route aan met ?limit=10&page=3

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
        <div>
            <div>
                <h1>
                    Locaties (Pagina {pagedResult.page} van{" "}
                    {Math.ceil(pagedResult.total / pagedResult.per_page)})
                </h1>
                <div className="grid grid-cols-2 gap-4">
                    {pagedResult.data.map((loc) => (
                        <Link
                            key={loc.id}
                            href={`/locations/${loc.id}`}
                            className="border p-4"
                        >
                            <div key={loc.id} className="border p-4">
                                {loc.name}
                            </div>
                        </Link>
                    ))}
                </div>{" "}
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
