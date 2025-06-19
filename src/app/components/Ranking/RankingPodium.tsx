import Image from "next/image";
import Link from "next/link";
import type { User } from "@/app/type";
import PodiumSpot from "./PodiumSpot";

export default function RankingPodium({ topThree }: { topThree: User[] }) {
    // Zorg dat users al gesorteerd zijn op punten desc
    const [second, first, third] = [topThree[1], topThree[0], topThree[2]];

    const positions = [
        { rank: 2, style: "translate-y-4", size: "h-24 w-24" },
        { rank: 1, style: "", size: "h-28 w-28" },
        { rank: 3, style: "translate-y-6", size: "h-20 w-20" },
    ];
    return (
        <div className="flex justify-center items-end gap-4 mt-6 mb-8">
            {second && <PodiumSpot user={second} position={2} height="h-32" />}
            {first && <PodiumSpot user={first} position={1} height="h-40" />}
            {third && <PodiumSpot user={third} position={3} height="h-28" />}
        </div>
    );
}
