export const viewport = {
    themeColor: "#008000",
};
export const metadata = {
    title: "Belgian Checkin",
    description: "Check in op unieke locaties in België.",
    manifest: "/manifest.json",
};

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
import dynamic from "next/dynamic";

import ThemeToggler from "./components/Layout/ThemeToggler";
import BackButton from "./components/BackButton";
import CheckInButton from "./components/CheckinButton";
import AvatarMenu from "./components/Layout/AvatarMenu";
import { ThemeProvider } from "./context/ThemeProvider";
import { NotificationsProvider } from "./context/NotificationsProvider";
import AchievementPopup from "./components/Layout/AchievementPopup";
import FriendRequestPopup from "./components/Layout/FriendPopup";
const RootLayout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <html lang="nl" suppressHydrationWarning>
            <head>
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#008000" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
            </head>
            <body className="bg-white-200 text-black dark:bg-gray-900 dark:text-white min-h-screen flex flex-col overflow-x-hidden pt-20">
                {" "}
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <React.StrictMode>
                        <UserProvider>
                            <NotificationsProvider>
                                <LocationListProvider>
                                    <LocationProvider>
                                        <CheckInButton />
                                        <div className="fixed top-4 left-4 z-50 flex items-center gap-2">
                                            <BackButton />
                                        </div>
                                        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 ">
                                            <AchievementPopup />
                                            <FriendRequestPopup />
                                            <ThemeToggler />
                                            <AvatarMenu />
                                        </div>
                                        {/* <NavigationWrapper> */}
                                        <ProximityNotifier />
                                        {children}
                                        {/* </NavigationWrapper> */}
                                    </LocationProvider>
                                </LocationListProvider>
                            </NotificationsProvider>
                        </UserProvider>
                    </React.StrictMode>
                </ThemeProvider>
            </body>
        </html>
    );
};
export default RootLayout;
