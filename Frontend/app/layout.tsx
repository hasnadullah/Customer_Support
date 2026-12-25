import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pizza Club (Akora Khattak) | Cravings Made Delicious",
  description:
    "Hot, fresh and delicious food made for every craving at Pizza Club, Main GT Road, Near Khushal Khan Khattak Library, Ali Garh U-Turn, Akora Khattak. Free home delivery up to 5 KM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="bg-[#0D0D0D] text-white font-sans overflow-x-hidden selection:bg-[#E51920] selection:text-white">
        {children}
      </body>
    </html>
  );
}
