"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useUser } from "@/app/context/UserContext";
import { Avatar } from "@radix-ui/react-avatar";
import AvatarMenu from "./Layout/AvatarMenu";
const Header = () => {
    const { user, logout, loading } = useUser();
    const [menuOpen, setMenuOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    return (
        <>
            {/* Banner */}
            <header className="sticky top-0 bg-rose-900 shadow-lg border-b border-border mb-12 z-50">
                <div className="relative w-full px-4 py-2 lg:px-8 flex items-center justify-between">
                    {/* Links: logo + titel */}
                    <div className="flex items-center gap-2">
                        <Image
                            src="/clipart2523368.png"
                            alt="logo"
                            width={50}
                            height={50}
                            priority
                        />
                        <h1 className="text-2xl font-semibold text-white">
                            Belgian Checkin
                        </h1>
                    </div>

                    {/* Rechts: avatar + kaartje */}
                    <div className="absolute top-1 right-4 z-50 lg:right-8 ">
                        <AvatarMenu />
                    </div>
                </div>
            </header>
        </>
    );
};

export default Header;
