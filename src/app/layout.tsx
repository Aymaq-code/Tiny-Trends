import type { Metadata } from "next";
import type { MainLayout } from "@/src/types/types";
import { noto_sans_tagalog } from "@/public/fonts/fonts";
import Navbar from "@/src/components/Navbar";
import Providers from "../providers/Providers";
import ContextProvider from "./(shop)/context/ContextProvider";
import Footer from "@/src/components/Footer";
import "@/src/app/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "TinyTrends | Little looks, lots of love",
    template: "%s | TinyTrends",
  },
  description:
    "Shop comfortable clothing and shoes for kids and babies at TinyTrends, with thoughtful styles for everyday wear and special moments.",
};

export default function RootLayout({ children }: MainLayout) {
  return (
    <html lang="en">
      <body className={noto_sans_tagalog.className}>
        <main className="container">
          <Providers>
            <ContextProvider>
              <Navbar />
              {children}
              <Footer />
            </ContextProvider>
          </Providers>
        </main>
      </body>
    </html>
  );
}
