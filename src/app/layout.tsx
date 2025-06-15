import "leaflet/dist/leaflet.css";
import NavigationWrapper from "./components/Layout/NavigationWrapper";
import React from "react";

import "./globals.css";
import UserProvider from "../app/context/UserContext";
import { LocationProvider } from "./context/UserLocationContext";

import { ToastContainer } from "react-toastify";
import { Navigation } from "lucide-react";
// import { NotificationsProvider } from "./context/NotificationsProvider";
const RootLayout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <html lang="nl">
            <body className="bg-blue-200 flex flex-col min-h-screen h-full">
                <React.StrictMode>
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

                            <NavigationWrapper>{children}</NavigationWrapper>
                        </LocationProvider>
                    </UserProvider>
                </React.StrictMode>
            </body>
        </html>
    );
};
export default RootLayout;
