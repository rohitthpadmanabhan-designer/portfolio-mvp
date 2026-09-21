import type { Metadata } from "next";
import "./globals.css";
import { Dock } from "@/components/dock";
import { BackNavigationProvider } from "@/components/back-navigation";
import { ScrollFade } from "@/components/scroll-fade";
import { ThemeProvider } from "@/components/theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";

const siteUrl = process.env.NODE_ENV === "production"
  ? "https://rohitth.space"
  : "http://127.0.0.1:5173";

const siteTitle = "rohitth.space — How Rohitth thinks, designs, and builds";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s — rohitth.space" },
  description: "Rohitth — Product Designer and Founder",
  icons: {
    icon: [
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "400x400" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "400x400", type: "image/png" }],
  },
  openGraph: {
    title: siteTitle,
    description: "Rohitth — Product Designer and Founder",
    images: [
      {
        url: "/assets/og-cover.png",
        width: 1894,
        height: 754,
        alt: "RohitthUX Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: "Rohitth — Product Designer and Founder",
    images: ["/assets/og-cover.png"],
  },
};

const themeScript = `try{const t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',t==='light'?'#ffffff':'#171717')}}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><meta name="theme-color" content="#171717" /><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <TooltipProvider delay={250} timeout={100}>
          <ThemeProvider>
            <BackNavigationProvider>
              {children}
            </BackNavigationProvider>
            <ScrollFade />
            <Dock />
          </ThemeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
