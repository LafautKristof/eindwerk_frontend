// src/components/NavigationWrapper.tsx
"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";

interface Props {
    children: ReactNode;
}
export default function NavigationWrapper({ children }: Props) {
    const pathname = usePathname() ?? "";
    const isLocations = ["/locations", "/locations/"].includes(pathname);
    return (
        <>
            <main
                className={
                    isLocations ? "h-full w-full" : "flex-1 overflow-auto"
                }
            >
                {children}
            </main>
        </>
    );
}
