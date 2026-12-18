import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import StarField from "@/components/StarField";
import "./globals.css";


// Display font: headline, wordmark, big buttons.
const display = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

// Text font: labels, small text, paragraphs. A developer-flavoured mono.
const mono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "Devoscope 2027",
  description:
    "A fun career forecast for engineering students and IT professionals. Pick your sign and reveal your 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-mono text-ink">
        <StarField />
        {children}
      </body>
    </html>
  );
}