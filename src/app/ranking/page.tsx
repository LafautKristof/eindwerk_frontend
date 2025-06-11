// app/ranking/page.tsx
import { redirect } from "next/navigation";

// Wanneer iemand naar /ranking gaat, direct doorsturen naar /ranking/1
export default function RankingIndexPage() {
    redirect("/ranking/1");
}
