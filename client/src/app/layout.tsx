import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import GoogleProvider from "@/components/providers/GoogleProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Omnidesk — All Your Work. One Desk.",
  description: "Combine Kanban boards, Discord-style chat, and video calls in one powerful workspace. Built for teams who ship fast.",
  keywords: ["project management", "kanban", "team chat", "video calls", "saas", "collaboration", "omnidesk"],
  authors: [{ name: "Gaurav Maurya" }],
  openGraph: {
    title: "Omnidesk - Team Collaboration Platform",
    description: "Manage projects, chat, and call — all from one desk.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full bg-[#0a0e17] text-slate-100 font-sans selection:bg-teal-500/30 selection:text-teal-200">
        <GoogleProvider>
          {children}
        </GoogleProvider>
      </body>
    </html>
  );
}
