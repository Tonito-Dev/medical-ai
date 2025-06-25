import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Medical Assistance",
  description: "AI assist in troubleshooting and device details",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
