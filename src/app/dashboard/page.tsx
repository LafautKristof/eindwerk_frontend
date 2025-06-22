// // app/dashboard/page.tsx

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DashboardClient from "../components/Dashboard/DashboardClient";
import { getUserFromToken } from "@/app/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardPage(props: {
    searchParams: Promise<{ tab?: string; page?: string; sub?: string }>;
}) {
    const searchParams = await props.searchParams;
    const allowedTabs = [
        "profile",
        "photos",
        "friends",
        "checkins",
        "suggestions",
    ];
    const page = searchParams.page ?? "1";
    const sub = searchParams.sub ?? "accepted";
    const activeTab = allowedTabs.includes(searchParams.tab || "")
        ? searchParams.tab!
        : "profile";
    const token = (await cookies()).get("auth_token")?.value;
    console.log("token in dashboard", token);

    if (!token) {
        redirect("/login");
    }

    let user;
    try {
        user = await getUserFromToken(token);
    } catch (err) {
        redirect("/login");
    }

    return <DashboardClient activeTab={activeTab} page={page} sub={sub} />;
}
