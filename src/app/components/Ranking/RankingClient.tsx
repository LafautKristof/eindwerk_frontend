//app//components/Ranking/RankingClient.tsx
import { cookies } from "next/headers";
import RankingPodium from "./RankingPodium";
import RankingListItem from "./RankingListItem";
import { User } from "@/app/type";
import { redirect } from "next/navigation";

const RankingClient = async () => {
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) return redirect("/login");
    const resRanking = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ranking`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );

    const ranking = await resRanking.json();
    const topThree = ranking.data.slice(0, 3);
    const rest: User[] = ranking.data.slice(3);

    return (
        <>
            <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-4">
                Ranking
            </h1>
            <RankingPodium topThree={topThree} />
            <div className="mt-6 flex flex-col items-center justify-center space-y-2 mb-32">
                {rest.map((user, index) => (
                    <RankingListItem
                        key={user.id}
                        user={user}
                        position={index + 4}
                    />
                ))}
            </div>
        </>
    );
};
export default RankingClient;
