import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://jobs-notif.vercel.app"),
  title: {
    default: "JobsNotif | Info Karier & Notifikasi Lowongan Kerja",
    template: "%s | JobsNotif",
  },
  description:
    "Temukan informasi profesi dan dapatkan notifikasi peluang kerja sesuai minat melalui Telegram bersama JobsNotif.",
  applicationName: "JobsNotif",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    url: "https://jobs-notif.vercel.app",
    siteName: "JobsNotif",
    title: "JobsNotif | Info Karier & Notifikasi Lowongan Kerja",
    description:
      "Temukan informasi profesi dan dapatkan notifikasi peluang kerja sesuai minat melalui Telegram bersama JobsNotif.",
    images: [
      {
        url: "https://jobs-notif.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "JobsNotif - Notifikasi Peluang Kerja dan Jasa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JobsNotif | Info Karier & Notifikasi Lowongan Kerja",
    description:
      "Temukan informasi profesi dan dapatkan notifikasi peluang kerja melalui JobsNotif.",
    images: ["https://jobs-notif.vercel.app/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
