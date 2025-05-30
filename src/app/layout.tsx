import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import "leaflet/dist/leaflet.css";

import "./globals.css";
import UserProvider from "../app/context/UserContext";
import { LocationProvider } from "./context/UserLocationContext";
import { cookies } from "next/headers";
import { ToastContainer } from "react-toastify";
const RootLayout = async ({ children }: { children: React.ReactNode }) => {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    let user = null;

    if (token) {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user`,
            {
                headers: { Authorization: `Bearer ${token}` },
                cache: "no-store",
            }
        );
        if (res.ok) {
            user = await res.json();
        }
    }
    return (
        <html>
            <body>
                <UserProvider initialUser={user}>
                    <LocationProvider>
                        <ToastContainer
                            position="top-center"
                            autoClose={3000}
                            hideProgressBar={false}
                            newestOnTop
                            closeOnClick
                            pauseOnHover
                            theme="light"
                        />

                        <Header />
                        <main>{children}</main>
                        <Footer />
                    </LocationProvider>
                </UserProvider>
            </body>
        </html>
    );
};
export default RootLayout;
