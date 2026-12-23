import type { Metadata } from "next";
import Navbar from "../component/layout/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Portal",
  description: "Student management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}