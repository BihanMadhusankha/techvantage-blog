import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { constructMetadata } from "@/lib/seo";
import { GoogleFonts } from "@/components/layout/GoogleFonts";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preload LCP hero image — critical for mobile performance */}
        <link
          rel="preload"
          as="image"
          href="/hero/tech_hero_banner.webp"
          type="image/webp"
        />
        {/* Machine-readable Markdown & LLM discovery links */}
        <link rel="alternate" type="text/markdown" href="/index.md" title="TechVantage Homepage (Markdown)" />
        <link rel="describedby" type="text/markdown" href="/llms.txt" title="TechVantage llms.txt" />
        {/* Google Analytics — deferred, non-blocking */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-THT96WD1M5"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-THT96WD1M5');
          `}
        </Script>
        {/* Non-render-blocking font load via client component */}
        <GoogleFonts />
        {/* Google Translate — fully deferred, loads after page is interactive */}
        <Script id="google-translate-init" strategy="lazyOnload">
          {`
            function googleTranslateElementInit() {
              new google.translate.TranslateElement({pageLanguage: 'en', autoDisplay: false}, 'google_translate_element');
            }
          `}
        </Script>
        <Script src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="lazyOnload" />
        {/* Google AdSense — uncomment and add your ca-pub-XXXXXXXXXXXXXXXX ID before requesting review:
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        */}
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground transition-colors duration-300`}
      >
        <Providers>
          <div className="relative flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}