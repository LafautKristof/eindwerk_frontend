import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import "leaflet/dist/leaflet.css";

import "./globals.css";
import UserProvider from "../app/context/UserContext";
import { LocationProvider } from "./context/UserLocationContext";

import { ToastContainer } from "react-toastify";
const RootLayout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <html>
            <body className="bg-orange-200/50 ">
                <UserProvider>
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
                        <main className="bg-beige-200">{children}</main>
                        <Footer />
                    </LocationProvider>
                </UserProvider>
            </body>
        </html>
    );
};
export default RootLayout;
