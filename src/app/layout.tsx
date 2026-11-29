import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingCtaBadge } from "@/components/FloatingCtaBadge";
import { SCHOOL_INFO } from "@/data/schoolData";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: `${SCHOOL_INFO.name} | Preschool in Rajarhat, Kolkata`,
    template: `%s | ${SCHOOL_INFO.name}`,
  },
  description: SCHOOL_INFO.ethosStatement,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF9F3] text-[#141A18] font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <FloatingCtaBadge />
        <Footer />
      </body>
    </html>
  );
}
