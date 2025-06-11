import * as React from "react";

import UserItem from "./UserItem";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/app/components/ui/carousel";
import type { FriendItem } from "@/app/type";

export function FriendCarousel({ friends }: { friends: FriendItem[] }) {
    return (
        <Carousel className="w-full">
            <CarouselContent className="grid grid-rows-2 grid-flow-col auto-cols-[200px] gap-4">
                {friends.map((user) => (
                    <CarouselItem key={user.id}>
                        {/* <UserItem user={user} /> */}
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
        </Carousel>
    );
}
