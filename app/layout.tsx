import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { PropsWithChildren } from "react";
import "./globals.css";
import { Header } from "@/components/header";
import ActiveSectionProvider from "@/context/ActiveSectionProvider";
import Footer from "@/components/footer";

const poppins = Poppins({
   variable: "--font-poppins",
   subsets: ["latin"],
   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
   title: "Swift AI Coin",
   description: "Swift AI Coin - The Future of Money",
};

export const viewport: Viewport = {
   colorScheme: "dark",
   themeColor: "var(--color-primary)",
};

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
   return (
      <html lang="en" className="scroll-smooth">
         <body className={cn(poppins.variable, "antialiased ")}>
            <ActiveSectionProvider>
               <Header />
               {children}
               <Footer />
            </ActiveSectionProvider>
         </body>
      </html>
   );
}
