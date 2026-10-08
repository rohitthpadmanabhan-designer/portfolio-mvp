import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { BackNavigationProvider } from "@/components/back-navigation";
import { SiteChrome } from "@/components/site-chrome";
import { ThemeProvider } from "@/components/theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const siteUrl = process.env.NODE_ENV === "production"
  ? "https://rohitth.space"
  : "http://127.0.0.1:5173";

const siteTitle = "rohitth.space — How Rohitth thinks, designs, and builds";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s — rohitth.space" },
  description: "Rohitth — Product Designer and Founder",
  icons: {
    icon: [{ url: "/assets/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon" }],
  },
  openGraph: {
    title: siteTitle,
    description: "Rohitth — Product Designer and Founder",
    images: [
      {
        url: "/assets/og-cover.png",
        width: 1894,
        height: 754,
        alt: "Rohitth Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: "Rohitth — Product Designer and Founder",
    creator: "@heyrohitth",
    images: ["/assets/og-cover.png"],
  },
};

const themeScript = `try{const t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',t==='light'?'#ffffff':'#171717')}}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head><meta name="theme-color" content="#171717" /><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <TooltipProvider delay={250} timeout={100}>
          <ThemeProvider>
            <BackNavigationProvider>
              {children}
            </BackNavigationProvider>
            <SiteChrome />
          </ThemeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
