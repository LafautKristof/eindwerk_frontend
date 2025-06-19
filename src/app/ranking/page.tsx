// app/ranking/page.tsx
import { redirect } from "next/navigation";
import RankingClient from "../components/Ranking/RankingClient";

// Wanneer iemand naar /ranking gaat, direct doorsturen naar /ranking/1
const page = async () => {
    return (
        <div>
            <RankingClient />
        </div>
    );
};
export default page;
