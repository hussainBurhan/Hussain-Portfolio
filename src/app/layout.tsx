import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { ChatWidget } from "@/components/ChatWidget";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hussain-portfolio-three.vercel.app"),
  title: "Hussain Burhanuddin · Senior AI/ML Engineer",
  description:
    "Senior AI/ML Engineer in Islamabad building RAG pipelines, multi-agent systems, computer vision services and production backends.",
  openGraph: {
    title: "Hussain Burhanuddin · Senior AI/ML Engineer",
    description:
      "RAG pipelines, multi-agent systems, computer vision and production backends for clients like Fiserv, ESPN and Coinbase.",
    images: ["/Hussain.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="font-sans">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
