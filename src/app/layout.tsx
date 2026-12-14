import type { Metadata } from "next";
import { Inter, Smooch_Sans } from "next/font/google";
import "./globals.css";
import { ChatWidget } from "@/components/ChatWidget";

const smooch = Smooch_Sans({ subsets: ["latin"], variable: "--font-smooch", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hussain-portfolio-three.vercel.app"),
  title: "Hussain Burhanuddin · Senior AI/ML Engineer",
  description:
    "Senior AI/ML Engineer in Islamabad building RAG pipelines, multi-agent systems, computer vision services and production backends.",
  openGraph: {
    title: "Hussain Burhanuddin · Senior AI/ML Engineer",
    description:
      "RAG pipelines, multi-agent systems, computer vision and production backends for clients like Fiserv, ESPN and Coinbase.",
    images: ["/Hussain_1800x1800_bg_removed.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${smooch.variable} ${inter.variable}`}>
      <body className="font-sans">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
