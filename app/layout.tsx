import type { Metadata } from "next";
import { ContactProvider } from "@/components/v2/ContactDrawer";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { META } from "@/content/site";
import { instrument, jakarta, jetbrains } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jadamz.com"),
  title: {
    default: META.home.title,
    template: "%s",
  },
  description: META.home.description,
  applicationName: "JAdamz",
  authors: [{ name: "Joseph Adams", url: "https://jadamz.com" }],
  creator: "Joseph Adams",
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jadamz.com",
    siteName: "JAdamz",
    title: META.home.title,
    description: META.home.description,
  },
  twitter: {
    card: "summary_large_image",
    title: META.home.title,
    description: META.home.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#1C1B19] font-sans text-[#F5F5F3]">
        <ContactProvider>
          <div className="v2-root flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ContactProvider>
      </body>
    </html>
  );
}
