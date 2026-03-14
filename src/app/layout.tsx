import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pranav Sai Musham | Software Engineer",
  description:
    "Software Engineer specializing in AI/ML, full-stack development, and cloud infrastructure. M.S. Computer Science at Indiana University Indianapolis.",
  keywords: [
    "Pranav Sai Musham",
    "Software Engineer",
    "AI/ML",
    "Full Stack Developer",
    "React",
    "Python",
    "Indiana University",
  ],
  authors: [{ name: "Pranav Sai Musham" }],
  openGraph: {
    title: "Pranav Sai Musham | Software Engineer",
    description:
      "Software Engineer specializing in AI/ML, full-stack development, and cloud infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
