import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const siteUrl = "https://samirraj.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Samir Raj — Mathematics & Computing @ IIT Guwahati",
  description:
    "Samir Raj is a Mathematics & Computing student at IIT Guwahati working across software engineering, machine learning, algorithms, systems, and quantitative research.",
  keywords: [
    "Samir Raj",
    "IIT Guwahati",
    "Mathematics and Computing",
    "Software Engineer",
    "Machine Learning",
    "Quantitative Research",
  ],
  authors: [{ name: "Samir Raj" }],
  openGraph: {
    title: "Samir Raj — Mathematics & Computing @ IIT Guwahati",
    description:
      "Software engineering, machine learning, algorithms, systems, and quantitative research — from an engineer building at the intersection of mathematics and computing.",
    url: siteUrl,
    siteName: "Samir Raj",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samir Raj — Mathematics & Computing @ IIT Guwahati",
    description:
      "Software engineering, machine learning, algorithms, systems, and quantitative research.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className="antialiased bg-bg text-text-primary"
      >
        {children}
      </body>
    </html>
  );
}
