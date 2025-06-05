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
import { Button } from "./ui/button";
import Image from "next/image";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
    const { user, logout } = useUser();
    console.log("user", user);

    return (
        <>
            <div className="relative w-full h-32 ">
                <Image
                    src="/Ghent_banner_1.jpg"
                    alt="Ghent banner"
                    fill
                    className="object-cover"
                    priority={false}
                />
            </div>
            <Sheet>
                <SheetTrigger>
                    <GiHamburgerMenu className="text-gray-600 hover:text-gray-900 w-10 h-10 p-2 transition-colors duration-200 " />
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        {/* fontcolor in title in tailwindcss */}
                        <SheetTitle className=" text-[var(--rust)] font-bold text-2xl"></SheetTitle>
                        <div className="flex flex-col gap-4 pt-4">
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
                                    {/* In plaats van Link naar “/logout”: sleep logout() direct in een button */}
                                    <button
                                        onClick={logout}
                                        className="text-left text-[var(--rust)] hover:underline"
                                    >
                                        Uitloggen
                                    </button>
                                </>
                            ) : (
                                <SheetClose asChild>
                                    <Link href="/login">Inloggen</Link>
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
