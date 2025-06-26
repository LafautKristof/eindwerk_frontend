//app/components/Profile/FriendsTab.tsx
"use client";
import Image from "next/image";
import { Friend, PaginationLink } from "@/app/type";
type PaginatedFriendsResponse = {
    current_page: number;
    data: Friend[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
};
import PaginationButtons from "../Dashboard/PaginationButton";

type Props = {
    friends: PaginatedFriendsResponse;
    currentPage: number;
};

const FriendsTab = ({ friends, currentPage }: Props) => {
    return (
        <div className="mb-36 px-4">
            <h2 className="text-lg font-semibold mb-4 text-center">Vrienden</h2>

            <div className="flex flex-wrap justify-center gap-6">
                {friends.data.map((friend) => (
                    <div
                        key={friend.id}
                        className="flex flex-col items-center w-[80px] text-center"
                    >
                        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-purple-500 shadow">
                            <Image
                                src={
                                    friend.path_image_profile
                                        ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${friend.path_image_profile}`
                                        : "/guest_picture.png"
                                }
                                alt={friend.name}
                                width={64}
                                height={64}
                                className="rounded-full border-2 border-purple-500 object-cover shadow"
                            />
                        </div>
                        <div className="mt-1 text-sm font-medium truncate max-w-[80px]">
                            {friend.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-300">
                            ⭐ {friend.points}
                        </div>
                    </div>
                ))}
            </div>

            <PaginationButtons
                currentPage={currentPage}
                lastPage={friends.last_page}
                tab="friends"
                sub="accepted"
            />
        </div>
    );
};

export default FriendsTab;
