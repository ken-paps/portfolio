import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ken — Full-Stack Engineer, Mobile & Backend Developer",
  description:
    "Portfolio of Ken (@ken-paps): Full-Stack Web, React Native (Expo) Mobile, and Backend API engineering projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
