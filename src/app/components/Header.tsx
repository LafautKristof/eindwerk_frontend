"use client";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetClose,
} from "@/app/components/ui/sheet";
import Link from "next/link";
import { useUser } from "../context/UserContext";
import Image from "next/image";
import { GiHamburgerMenu } from "react-icons/gi";
// import { useNotifications } from "../context/NotificationsProvider";
import { useState } from "react";

const Header = () => {
    const { user, logout } = useUser();
    //  const { count } = useNotifications();
    const [friendsOpen, setFriendsOpen] = useState(false);

    return (
        <>
            {/* Banner */}
            <div className="relative w-full h-32">
                <Image
                    src="/Ghent_banner_1.jpg"
                    alt="Ghent banner"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Sheet en trigger */}
            <Sheet>
                <SheetTrigger className="relative">
                    <GiHamburgerMenu className="text-gray-600 hover:text-gray-900 w-10 h-10 p-2 transition-colors duration-200" />
                    {/* {count > 0 && (
                        <span className="absolute -top-0 -right-0 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                            {count}
                        </span>
                    )} */}
                </SheetTrigger>

                <SheetContent aria-describedby="sheet-description">
                    <div id="sheet-description" className="sr-only">
                        Navigatiemenu met links naar Home, Locations, Profiel,
                        Map, Friends en Inloggen of Uitloggen.
                    </div>

                    <SheetHeader>
                        <SheetTitle className="text-[var(--rust)] font-bold text-2xl">
                            Menu
                        </SheetTitle>

                        <div className="flex flex-col gap-4 pt-4">
                            {/* Standaard links */}
                            <SheetClose asChild>
                                <Link href="/">Home</Link>
                            </SheetClose>
                            <SheetClose asChild>
                                <Link href="/locationsgrid">Locations</Link>
                            </SheetClose>

                            {user ? (
                                <>
                                    <SheetClose asChild>
                                        <Link href="/profile">Profiel</Link>
                                    </SheetClose>
                                    <SheetClose asChild>
                                        <Link href="/locations">Map</Link>
                                    </SheetClose>

                                    {/* Friends-knop toggle submenu */}
                                    <button
                                        onClick={() =>
                                            setFriendsOpen((open) => !open)
                                        }
                                        className="relative inline-flex items-center text-left font-medium"
                                    >
                                        Friends
                                        {/* {count > 0 && (
                                            <span className="absolute -top-1 -right-4 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                                                {count}
                                            </span>
                                        )} */}
                                    </button>

                                    {/* Submenu */}
                                    {friendsOpen && (
                                        <div className="pl-6 mt-1 space-y-1">
                                            <SheetClose asChild>
                                                <Link
                                                    href="/friends"
                                                    className="block px-2 py-1 rounded hover:bg-gray-100"
                                                >
                                                    Mijn vrienden
                                                </Link>
                                            </SheetClose>
                                            <SheetClose asChild>
                                                <Link
                                                    href="/friends/requests"
                                                    className="relative block px-2 py-1 rounded hover:bg-gray-100"
                                                >
                                                    Verzoeken ontvangen
                                                    {/* {count > 0 && (
                                                        <span
                                                            className="
                                absolute
                                -top-1
                                -right-2
                                bg-red-500
                                text-white
                                text-xs
                                w-5
                                h-5
                                rounded-full
                                flex
                                items-center
                                justify-center
                                animate-pulse
                              "
                                                        >
                                                            {count}
                                                        </span>
                                                    )} */}
                                                </Link>
                                            </SheetClose>
                                        </div>
                                    )}

                                    <button
                                        onClick={logout}
                                        className="text-left text-[var(--rust)] hover:underline"
                                    >
                                        Uitloggen
                                    </button>
                                </>
                            ) : (
                                <SheetClose asChild>
                                    <Link href="/authenticatepage">
                                        Inloggen
                                    </Link>
                                </SheetClose>
                            )}
                        </div>
                    </SheetHeader>
                </SheetContent>
            </Sheet>
        </>
    );
};

export default Header;
