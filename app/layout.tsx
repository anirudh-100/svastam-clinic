import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { ChatWidget } from "@/components/chatbot/chat-widget";
import { JsonLd } from "@/components/ui/json-ld";
import { localBusinessJsonLd, physicianJsonLd } from "@/lib/seo";
import { clinic } from "@/lib/clinic";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-next",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-next",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://svastamskinandhairclinic.com"),
  title: {
    default: `${clinic.name} | Dr. Neeharika Goyal, Ashok Vihar, New Delhi`,
    template: `%s | ${clinic.name}`,
  },
  description: clinic.description,
  keywords: [
    "dermatologist Delhi",
    "skin clinic Ashok Vihar",
    "Dr Neeharika Goyal",
    "laser hair removal Delhi",
    "acne treatment Delhi",
    "hair loss treatment Delhi",
    "chemical peel Delhi",
    "ultherapy Delhi",
    "anti aging Delhi",
    "pigmentation treatment Delhi",
  ],
  authors: [{ name: clinic.doctor.name }],
  creator: clinic.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: clinic.name,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={localBusinessJsonLd()} />
        <JsonLd data={physicianJsonLd()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <ChatWidget />
      </body>
    </html>
  );
}
