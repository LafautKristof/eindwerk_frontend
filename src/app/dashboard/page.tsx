// // app/dashboard/page.tsx
// "use client";

// import { redirect } from "next/navigation";
// export const dynamic = "force-dynamic";
// import DashboardClient from "../components/DashboardClient";
// import LoaderComponent from "../components/LoaderComponent";
// import { useUser } from "../context/UserContext";

// import { useRouter } from "next/navigation";
// import LoginRegisterComponent from "../components/LoginRegister/LoginRegisterComponent";

// export default function DashboardPage() {
//     const { user, loading } = useUser();

//     if (loading) return <LoaderComponent />;
//     if (user)
//         return (
//             <>
//                 <DashboardClient user={user} />
//             </>
//         );

//     return <LoginRegisterComponent />;
// }

// app/dashboard/page.tsx  (server-component)
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DashboardClient from "../components/DashboardClient";
import { getUserFromToken } from "@/app/lib/auth"; // helper om token te valideren

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
    // 1) Haal de token uit de cookie
    const token = (await cookies()).get("auth_token")?.value;
    console.log("token in dashboard", token);
    // 2) Redirect naar /login als er geen token is
    if (!token) {
        redirect("/authenticatepage");
    }

    // 3) Valideer de token (bijv. call naar jouw backend)
    let user;
    try {
        user = await getUserFromToken(token);
    } catch (err) {
        // Ongeldige of verlopen token? Terug naar login.
        redirect("/authenticatepage");
    }

    // 4) Alles OK → render de client-component met de user
    return <DashboardClient user={user} />;
}
