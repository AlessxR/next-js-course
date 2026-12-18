import { TheHeader } from "@/components/TheHeader";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { TheFooter } from "@/components/TheFooter";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: {
        default: "AlexandrM Blog",
        template: "%s | AlexandrM",
    },
    description: "A clean blog built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <TheHeader />
                <main className="main-content container">{children}</main>
                <TheFooter />
            </body>
        </html>
    );
}
