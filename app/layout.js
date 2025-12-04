import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";

export const metadata = {
  metadataBase: new URL("https://agentic-3c068d34.vercel.app"),
  title: {
    default: "Agentic - Minimalist Startup Landing",
    template: "%s ? Agentic"
  },
  description: "A clean, minimalist startup landing page with creative micro-interactions.",
  openGraph: {
    title: "Agentic - Minimalist Startup Landing",
    description: "A clean, minimalist startup landing page with creative micro-interactions.",
    url: "https://agentic-3c068d34.vercel.app",
    siteName: "Agentic",
    images: [{ url: "/og.svg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic - Minimalist Startup Landing",
    description: "A clean, minimalist startup landing page with creative micro-interactions.",
    images: ["/og.svg"],
    creator: "@agentic"
  },
  icons: {
    icon: "/favicon.svg"
  }
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
