import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Exercises 9",
  description: "A blog and todo app built with the Next.js App Router",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.16),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.16),_transparent_30%),linear-gradient(180deg,_#fffaf0_0%,_#fff_45%,_#f8fafc_100%)] text-slate-950">
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
          <header className="sticky top-4 z-20 mb-8 rounded-3xl border border-white/70 bg-white/75 px-4 py-4 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
                Exercises 9
              </Link>
              <nav className="flex flex-wrap gap-2 text-sm font-medium text-slate-600">
                <Link className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-950" href="/">
                  Home
                </Link>
                <Link className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-950" href="/posts">
                  Blog
                </Link>
                <Link className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-950" href="/todos">
                  Todos
                </Link>
              </nav>
            </div>
          </header>
          <main className="flex-1 pb-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
