import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/_components/header";

export const metadata: Metadata = {
  title: "Starter App",
  description: "Starter App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}