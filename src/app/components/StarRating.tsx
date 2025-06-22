// app/components/StarRating.tsx
import { IoStar, IoStarHalf, IoStarOutline } from "react-icons/io5";

const StarRating = ({ rating }: { rating: number }) => {
    return (
        <div className="flex">
            {[0, 1, 2, 3, 4].map((i) => {
                if (rating >= i + 1) {
                    return <IoStar key={i} className="text-yellow-500" />;
                } else if (rating >= i + 0.5) {
                    return <IoStarHalf key={i} className="text-yellow-500" />;
                } else {
                    return (
                        <IoStarOutline key={i} className="text-yellow-500" />
                    );
                }
            })}
        </div>
    );
};

export default StarRating;
