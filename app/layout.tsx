import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const description =
    "Privacy information and support for Satisfy, an offline puzzle journey.";
  const socialImage = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
    title: {
      default: "Satisfy · Privacy & Support",
      template: "%s · Satisfy",
    },
    description,
    applicationName: "Satisfy",
    category: "games",
    icons: {
      icon: "/satisfy-icon.png",
      apple: "/satisfy-icon.png",
    },
    openGraph: {
      type: "website",
      siteName: "Satisfy",
      title: "Satisfy · Privacy & Support",
      description,
      images: [
        {
          url: socialImage,
          width: 1731,
          height: 909,
          alt: "Satisfy privacy and support, with a colorful connected puzzle map.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Satisfy · Privacy & Support",
      description,
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
