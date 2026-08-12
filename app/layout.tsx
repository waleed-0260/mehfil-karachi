import type { Metadata } from "next";
import { Cormorant, Manrope } from "next/font/google";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { CartSheet } from "@/components/site/cart-sheet";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MEHFIL by Heima Khan | Rooftop Fine Dining, Lounge & Events — Karachi",
  description:
    "Fine dining, lounge, live music, and banquet events on the rooftop of Najeeb Center, PECHS Karachi. Opening August 14, 2026. Reserve a table or plan your event.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartSheet />
        <Toaster
          theme="dark"
          toastOptions={{
            classNames: {
              toast:
                "!bg-card !text-card-foreground !border-primary/30",
            },
          }}
        />
      </body>
    </html>
  );
}
