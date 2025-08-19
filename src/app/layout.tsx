import type { Metadata } from "next";
import "./globals.css";
import { nissanFont } from "@/lib/fonts";
import HtmlWrapper from "@/components/HtmlWrapper";

export const metadata: Metadata = {
  title: "Japan Motors E-Commerce",
  description: "Premium Japanese automotive parts and accessories.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nissanFont.variable}>
      <body className="!bg-background text-black dark:bg-black dark:text-white">
        <HtmlWrapper>{children}</HtmlWrapper>
      </body>
    </html>
  );
}
