import type { Metadata } from "next";
import { ThemeProvider } from "@/theme/ThemeContext";
import { QueryProvider } from "@/lib/QueryProvider";
import "./page.module.css";

const title = "Language Mirror: AI Language Tutor for Regional Dialects";
const description =
  "Practice speaking Italian, Spanish, French, German and Japanese with an AI voice tutor. 15 regional dialect personas, honest corrections, live subtitles.";
const image = {
  url: "/demo-dark.png",
  width: 1919,
  height: 926,
  alt: "Language Mirror conversation with Sofia, an Italian tutor from Florence",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://project-language-mirror.vercel.app"),
  title,
  description,
  applicationName: "Language Mirror",
  authors: [{ name: "Om Patel", url: "https://github.com/omunite215" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Language Mirror",
    title,
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
