import type { Metadata } from "next";
import { Golos_Text, Noto_Serif } from "next/font/google";
import "./globals.css";

const body = Golos_Text({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

const heading = Noto_Serif({
  variable: "--font-heading",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: { default: "Зурхай", template: "%s · Зурхай" },
  description: "Монгол зурхай, мэргэ төлгийн үйлчилгээ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="mn" className={`${body.variable} ${heading.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
