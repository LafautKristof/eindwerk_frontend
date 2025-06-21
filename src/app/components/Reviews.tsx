"use client";

import { useEffect, useState } from "react";
import Pagination from "./Pagination";
import type { Reviews } from "../type";
import StarRating from "./StarRating";
import PaginationButtons from "./Dashboard/PaginationButton";

type PaginatedReviews = {
    data: Reviews[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
};

type Props = {
    locationId: number;
};

export default function Reviews({ locationId }: Props) {
    const [page, setPage] = useState(1);
    const [reviews, setReviews] = useState<PaginatedReviews | null>(null);

    useEffect(() => {
        const fetchReviews = async () => {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/locations/${locationId}/full?page=${page}`,
                { cache: "no-store" }
            );
            const json = await res.json();
            setReviews(json.reviews);
        };

        fetchReviews();
    }, [locationId, page]);

    if (!reviews) return <p>Reviews worden geladen...</p>;

    const average =
        reviews?.data?.length > 0
            ? reviews?.data?.reduce((sum, r) => sum + r.rating, 0) /
              reviews.data.length
            : 0;

    return (
        <section className="max-w-3xl mx-auto p-4 space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Reviews</h2>
                <StarRating rating={average} />
            </div>

            {Array.isArray(reviews.data) && reviews.data.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center text-gray-600 dark:text-gray-300 py-8 space-y-4">
                    <p className="text-lg font-medium">Nog geen reviews</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                        Wees de eerste om een review te schrijven en deel je
                        ervaring met deze locatie!
                    </p>
                </div>
            ) : (
                Array.isArray(reviews.data) &&
                reviews.data.map((r) => (
                    <div key={r.id} className="border p-4 rounded">
                        <div className="flex justify-between items-center mb-2">
                            <StarRating rating={r.rating} />
                            <p className="text-white-700">{r.user_name}</p>
                        </div>
                        <div
                            className="text-white-700"
                            dangerouslySetInnerHTML={{ __html: r.comment }}
                        />
                        <p className="text-xs text-white-500">
                            Gepost op{" "}
                            {new Date(r.created_at).toLocaleDateString("nl-BE")}
                        </p>
                    </div>
                ))
            )}

            {/* 👇 pagination onderaan */}
            <PaginationButtons
                currentPage={reviews.current_page}
                lastPage={reviews.last_page}
                tab="reviews"
                sub={locationId.toString()}
            />
        </section>
    );
}
