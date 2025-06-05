import type { Reviews as ReviewsType } from "../type";
import StarRating from "./StarRating";

type ReviewsProps = { reviews: ReviewsType[] };
const Reviews: React.FC<ReviewsProps> = ({ reviews }) => {
    if (reviews.length === 0) {
        return <p>Geen reviews beschikbaar.</p>;
    }

    return (
        <div className="space-y-4 mt-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Reviews</h2>
                <div>
                    <StarRating
                        rating={
                            reviews.reduce((acc, r) => acc + r.rating, 0) /
                            reviews.length
                        }
                    />
                </div>
            </div>
            {reviews.map((r) => (
                <div key={r.id} className="border p-4 rounded">
                    {/* Header met rating links en gebruiker rechts */}
                    <div className="flex justify-between items-center mb-2">
                        <p className="font-medium">Rating: {r.rating}/5</p>
                        <p className="text-gray-700">{r.user_name}</p>
                    </div>

                    <p className="text-gray-700">{r.comment}</p>
                    <p className="text-xs text-gray-500">
                        Gepost op {new Date(r.created_at).toLocaleDateString()}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default Reviews;
