import "./globals.css";
import Script from "next/script";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Motion from "../components/Motion";

export const metadata = {
  metadataBase: new URL("https://smsa-one.vercel.app"),
  title: "SMSA — Daily social media content for busy businesses",
  description:
    "SMSA makes a fresh ad video for your business every day — captions, hashtags and posting included. First 3 days free.",
  verification: {
    google: "wjDg6l0_hOEXMZTgUWXMk5WvbMuEhHuuexEKktB4h-M",
  },
  openGraph: {
    title: "SMSA — Daily social media content for busy businesses",
    description:
      "A fresh ad video for your business every day — captions, hashtags and posting included. First 3 days free.",
    url: "https://smsa-one.vercel.app/",
    siteName: "SMSA",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "SMSA — You run the business. We keep it posting.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMSA — Daily social media content for busy businesses",
    description:
      "A fresh ad video for your business every day — captions, hashtags and posting included. First 3 days free.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Motion />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Y6X9JKSJDP"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-Y6X9JKSJDP');`}
        </Script>
      </body>
    </html>
  );
}
