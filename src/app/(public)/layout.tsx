import type { Metadata } from "next";
import "./globals.css";

import Footer from "@/components/ui/footer";

import { Open_Sans } from "next/font/google";

const mf = Open_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Amigo Oculto",
  description: "Website para organizar o amigo oculto da Família Sodré!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-br"
      className={mf.className}
    >
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
