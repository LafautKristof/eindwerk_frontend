// app/profile/edit/page.tsx
import ChangeBio from "@/app/components/MyProfile/ChangeBio";
import ChangeFavorites from "@/app/components/MyProfile/ChangeFavorites";
import ChangePassword from "@/app/components/MyProfile/ChangePassword";
import ChangePicture from "@/app/components/MyProfile/ChangePicture";
import { cookies } from "next/headers";

export default async function EditProfilePage() {
    const token = (await cookies()).get("auth_token")?.value;

    const [categoriesRes, favoritesRes] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allCategories`, {
            cache: "no-store",
        }),
        fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/favorites`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        }),
    ]);
    const categories = await categoriesRes.json();
    const favoriteIds = await favoritesRes.json(); // bijv. [1, 3]
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-12">
            <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-4">
                Dashboard
            </h1>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    <ChangePicture />
                    <ChangeBio />
                    <ChangeFavorites
                        categories={categories}
                        favoriteIds={favoriteIds}
                    />
                    <ChangePassword />
                </div>
            </div>
        </div>
    );
}
