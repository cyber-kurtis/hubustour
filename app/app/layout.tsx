import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "USTOUR · App Hub",
  description: "Internal app launcher for USTOUR — a Balkan-focused incoming travel agency",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "USTOUR Hub",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07203f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        height: '100dvh',
        background: 'radial-gradient(120% 90% at 50% 0%, #0c2b58 0%, #07203f 45%, #04152a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "var(--font-sans)",
      }}>
        {children}
      </body>
    </html>
  );
}
