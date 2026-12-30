import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://teendream.me"),
  title: "Tina Brenkus — Senior Writer",
  description:
    "Senior writer for brand and B2B content. Brand voice, thought leadership, long-form, email, and campaigns for real estate, trade, and consumer companies.",
  openGraph: {
    title: "Tina Brenkus — Senior Writer",
    description:
      "Senior writer for brand and B2B content. Brand voice, thought leadership, long-form, email, and campaigns for real estate, trade, and consumer companies.",
    type: "website",
    siteName: "TeenDream",
    url: "https://teendream.me",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tina Brenkus — Senior Writer",
    description:
      "Senior writer for brand and B2B content. Brand voice, thought leadership, long-form, email, and campaigns for real estate, trade, and consumer companies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
