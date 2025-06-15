import "leaflet/dist/leaflet.css";
import NavigationWrapper from "./components/Layout/NavigationWrapper";
import React from "react";

import "./globals.css";
import UserProvider from "../app/context/UserContext";
import { LocationProvider } from "./context/UserLocationContext";
import { LocationListProvider } from "@/app/context/LocationListContext";
import { ToastContainer } from "react-toastify";
import { Navigation } from "lucide-react";
import ProximityNotifier from "./components/ProximityNotifier";
// import { NotificationsProvider } from "./context/NotificationsProvider";
const RootLayout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <html lang="nl">
            <body className="bg-blue-200 flex flex-col min-h-screen h-full">
                <React.StrictMode>
                    <UserProvider>
                        <LocationListProvider>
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

                                <NavigationWrapper>
                                    <ProximityNotifier />
                                    {children}
                                </NavigationWrapper>
                            </LocationProvider>
                        </LocationListProvider>
                    </UserProvider>
                </React.StrictMode>
            </body>
        </html>
    );
};
export default RootLayout;
