import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Binita Bhatta | AI Marketing Expert & Consultant",
  description: siteConfig.description,
  metadataBase: new URL("https://aiallymarket.com"),
  openGraph: {
    title: "Binita Bhatta | AI Marketing Expert & Consultant",
    description: siteConfig.description,
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
