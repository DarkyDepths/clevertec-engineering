import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "../styles/globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "CleverTec Engineering | Engineering Intelligence Into Motion",
  description: "Elite automotive engineering, AI solutions, and technical consulting. From concept to quantum, we engineer excellence for tomorrow's intelligent systems.",
  keywords: ["automotive engineering", "AI solutions", "machine learning", "technical consulting", "embedded systems", "ADAS", "software development"],
  authors: [{ name: "CleverTec Engineering" }],
  openGraph: {
    title: "CleverTec Engineering",
    description: "Engineering Intelligence Into Motion",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
