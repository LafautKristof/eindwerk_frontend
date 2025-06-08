import Link from "next/link";
import type { User } from "../type";
const UserItem = ({ user }: { user: User }) => {
    return (
        <Link
            href={`/profile/${user.id}`}
            className="flex flex-col items-center bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
        >
            {user.path_image_profile ? (
                <img
                    src={user.path_image_profile}
                    alt={user.name}
                    className="w-16 h-16 rounded-full object-cover mb-2"
                />
            ) : (
                <div className="w-16 h-16 bg-gray-200 rounded-full mb-2" />
            )}
            <span className="font-medium">{user.name}</span>
            <span className="text-sm text-gray-500 mt-1">
                {user.points} punten
            </span>
        </Link>
    );
};
export default UserItem;
