import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Oswald } from "next/font/google";
import "./globals.css";
import { ChatWidget } from "@/components/ChatWidget";

const oswald = Oswald({ subsets: ["latin"], weight: ["700"], variable: "--font-oswald", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-jetbrains", display: "swap" });

export const viewport: Viewport = { themeColor: "#fff4ec" };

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
    <html lang="en" className={`${oswald.variable} ${jetbrains.variable}`}>
      <body className="overflow-x-clip font-mono text-[15px] leading-[1.55]">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
