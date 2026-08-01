import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const romantic = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-romantic", weight: ["400","500","600","700"] });
export const metadata: Metadata = { title: "For Shibani ❤️", description: "A Girlfriend's Day story made with love." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.variable} ${romantic.variable}`}>{children}</body></html>;
}
