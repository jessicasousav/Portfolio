import { Outfit, Space_Mono } from "next/font/google";
import "./globals.css";

const head = Outfit({ subsets: ["latin"], variable: "--font-head", weight: ["300", "400", "500", "600", "700"] });
const body = Space_Mono({ subsets: ["latin"], variable: "--font-body", weight: ["400", "700"] });

export const metadata = {
  title: "Jéssica Vieira | Software Developer",
  description: "Portfolio of Jéssica Vieira, software developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
