import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import "./globals.css";
const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <html>
            <body>
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
};
export default RootLayout;
