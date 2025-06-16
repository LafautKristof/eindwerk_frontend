// src/components/NavigationWrapper.tsx
"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { useUser } from "@/app/context/UserContext";
import AvatarMenu from "./AvatarMenu";

interface Props {
    children: ReactNode;
}

export default function NavigationWrapper({ children }: Props) {
    const pathname = usePathname() ?? "";

    const isLocations = ["/locations", "/locations/"].includes(pathname);

    return (
        <>
            {/* {!isLocations && <Header />} */}
            <main
                className={
                    isLocations ? "h-full w-full" : "flex-1 overflow-auto"
                }
            >
                {children}
            </main>
            {/* {!isLocations && <Footer />} */}
        </>
    );
}
