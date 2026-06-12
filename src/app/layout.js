import { ThemeProvider } from "../context/ThemeContext";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "./globals.css";

export const metadata = {
    title: "ApTaxLedger Solution",
    description: "Your accounting and tax solutions provider",
    icons: {
        icon: '/assets/logo.png',
    },
    verification: {
        google: 'ZaT2-hEi4Xq3CckJ8Q2dd8yP7d1TYgNgtthwZwxwbQs',
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
                    integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                />
            </head>
            <body>
                <ThemeProvider>
                    <div className="site-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                        <Navbar />
                        <main style={{ flex: '1 0 auto' }}>
                            {children}
                        </main>
                        <Footer />
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
