import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Instrument_Serif, Roboto_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { MobileKeyboardGuard } from "@/components/MobileKeyboardGuard";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dayreel.app"),
  title: {
    default: "DayReel — Every day leaves a frame.",
    template: "%s · DayReel",
  },
  description:
    "Daily proof of work for designers, engineers, data analysts, AI/ML builders, writers, and founders. Log one honest win a day and turn steady craft into a living reel.",
  applicationName: "DayReel",
  icons: {
    icon: "/brand/dayreel-mark.svg",
    apple: "/brand/dayreel-mark.svg",
  },
  openGraph: {
    type: "website",
    siteName: "DayReel",
    title: "DayReel — Every day leaves a frame.",
    description:
      "Log one honest win a day. Build a role-tailored living reel, streak ring, and shareable Friday recap poster.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "DayReel — Every day leaves a frame.",
    description:
      "Daily proof of work for every tech & creative role — with streaks, multi-tag logs, and Friday recap posters.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F3EC" },
    { media: "(prefers-color-scheme: dark)", color: "#101319" },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('dayreel-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark');}else{document.documentElement.setAttribute('data-theme','light');}}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${dmSans.variable} ${instrumentSerif.variable} ${robotoMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[8px] focus:bg-[var(--dr-primary)] focus:px-4 focus:py-2.5 focus:text-[0.875rem] focus:font-semibold focus:text-[var(--dr-primary-ink)]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <MobileKeyboardGuard />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
