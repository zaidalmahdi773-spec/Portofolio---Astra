import { headers } from "next/headers";
import {
  Inter,
  Space_Grotesk,
  IBM_Plex_Sans_Arabic,
  Michroma,
  Reem_Kufi,
} from "next/font/google";
import "./globals.css";
import { DEFAULT_LOCALE, isLocale, dir as dirOf } from "@/lib/i18n";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});
const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-michroma",
  display: "swap",
});
const reemKufi = Reem_Kufi({
  subsets: ["arabic", "latin"],
  variable: "--font-reem-kufi",
  display: "swap",
});

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const h = await headers();
  const locale = h.get("x-locale") ?? DEFAULT_LOCALE;
  const lang = isLocale(locale) ? locale : "en";
  const dir = h.get("x-dir") ?? dirOf(lang);

  return (
    <html
      lang={isLocale(locale) ? locale : "en"}
      dir={dir}
      className={`${inter.variable} ${grotesk.variable} ${arabic.variable} ${michroma.variable} ${reemKufi.variable}`}
      suppressHydrationWarning
    >
      <body>
        <div className="ambient-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
