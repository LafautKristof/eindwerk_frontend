import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import "./globals.css";
import { UserProvider } from "./context/UserContext";
import { LocationProvider } from "./context/LocationContext";
const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <html>
            <body>
                <UserProvider>
                    <LocationProvider>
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
