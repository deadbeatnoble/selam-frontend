import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SelamMind - Mental Wellness",
  description: "Your calm mental wellness companion for Ethiopia",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=document.documentElement;if(t==='light'||t==='dark'){d.setAttribute('data-theme',t);}else{d.setAttribute('data-theme',window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${fraunces.variable} ${nunito.variable} bg-app text-primary min-h-screen antialiased`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
