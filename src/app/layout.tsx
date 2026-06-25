import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "The Clay Spoon — South Indian Cafe in Bhubaneswar",
  description: "Modern South Indian fusion cafe in Bhubaneswar. Serving fresh idlis, dosas, curries, and filter coffee. Visit us at Janpath Road, Unit 4.",
  keywords: "South Indian cafe Bhubaneswar, restaurant Odisha, dosa Bhubaneswar, filter coffee, The Clay Spoon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} font-body antialiased bg-background text-textDark`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
