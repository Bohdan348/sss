import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: {
        default: "Seals Valves & Piping Equipment, LLC | Texas Industrial Supply",
        template: "%s | Seals Valves & Piping Equipment"
    },
    description: "Fast quotes on seals, valves, and piping equipment for industrial applications in Texas. Reliable supply, competitive pricing, documentation available.",
    keywords: ["seals", "valves", "piping equipment", "gaskets", "industrial supply", "Texas"],
    authors: [{ name: "Seals Valves & Piping Equipment, LLC" }],
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        siteName: "Seals Valves & Piping Equipment, LLC",
        title: "Seals Valves & Piping Equipment, LLC | Texas Industrial Supply",
        description: "Fast quotes on seals, valves, and piping equipment for industrial applications in Texas.",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Header />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
