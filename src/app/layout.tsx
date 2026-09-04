import type { Metadata } from "next";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";

export const metadata: Metadata = {
  title: { default: "Rohitth — Product Designer", template: "%s — Rohitth" },
  description: "Rohitth — Product Designer and Founder",
};

const themeScript = `try{const t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',t==='light'?'#ffffff':'#171717')}}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><meta name="theme-color" content="#171717" /><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><TooltipProvider delay={250} timeout={100}>{children}</TooltipProvider></body>
    </html>
  );
}
