import { Inter } from "next/font/google";
import AnimatedBackground from "@/components/AnimatedBackground";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL('https://srtechsolutions.com'),
  title: {
    default: "SR Tech Solutions | Premium IT Consulting & Staffing",
    template: "%s | SR Tech Solutions"
  },
  description: "Empowering global enterprises with cutting-edge IT consulting, strategic staffing, and innovative technology solutions based in Hyderabad.",
  keywords: ["IT Consulting", "Strategic Staffing", "Hyderabad IT company", "Tech Recruitment", "Software Development", "Cloud Transformation"],
  authors: [{ name: "SR Tech Solutions" }],
  creator: "SR Tech Solutions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://srtechsolutions.com",
    title: "SR Tech Solutions | Premium IT Consulting",
    description: "Empowering businesses with top-tier tech talent and innovative solutions.",
    siteName: "SR Tech Solutions",
    images: [{
      url: "/images/hero.png",
      width: 1200,
      height: 630,
      alt: "SR Tech Solutions Consulting"
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SR Tech Solutions | Premium IT Consulting",
    description: "Empowering global enterprises with cutting-edge IT consulting.",
    images: ["/images/hero.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="antialiased">
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}

