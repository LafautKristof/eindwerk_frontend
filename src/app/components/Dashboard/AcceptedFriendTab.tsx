import Image from "next/image";
import { handleRemoveFriend } from "@/app/actions/friendships";
import { useUser } from "@/app/context/UserContext";
import { useState } from "react";

const AcceptedFriendTab = () => {
    const { user } = useUser();
    const [openConfirmId, setOpenConfirmId] = useState<number | null>(null);

    return (
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2 pt-4">
            {" "}
            {user?.friends?.accepted?.map((friend) => (
                <div
                    key={friend.id}
                    className="relative flex flex-col items-center min-w-[80px]"
                >
                    <div className="w-[80px] h-[80px] rounded-full ring-2 ring-pink-500 dark:ring-pink-400 overflow-hidden mt-2 ml-2">
                        <Image
                            src={
                                friend.path_image_profile ||
                                "/guest_picture.png"
                            }
                            alt={friend.name}
                            width={80}
                            height={80}
                            className="object-cover w-full h-full"
                        />
                    </div>

                    <p className="text-xs mt-2 text-center">{friend.name}</p>

                    <form action={handleRemoveFriend}>
                        <input
                            type="hidden"
                            name="friendId"
                            value={friend.id}
                        />
                        <button
                            className="absolute top-0 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
                            title="Verwijder"
                        >
                            x
                        </button>
                    </form>
                </div>
            ))}
        </div>
    );
};

export default AcceptedFriendTab;
