import type { Metadata, Viewport } from "next";
import { Literata, Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kutubxona.profiuniversity.uz"),
  title: {
    default: "Profi Kutubxona — Profi University elektron kutubxonasi",
    template: "%s · Profi Kutubxona",
  },
  description:
    "Profi University elektron kutubxonasi: darsliklar, o‘quv qo‘llanmalar va badiiy adabiyotni qidiring, saytning o‘zida o‘qing yoki yuklab oling.",
  applicationName: "Profi Kutubxona",
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    siteName: "Profi Kutubxona",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f1f" },
  ],
};

/** Mavzu (light/dark) birinchi chizishdan OLDIN qo'llanadi — "miltillash" bo'lmaydi. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${onest.variable} ${literata.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-bg text-fg">{children}</body>
    </html>
  );
}
