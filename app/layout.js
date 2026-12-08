import "@fontsource-variable/league-spartan";
import "@fontsource-variable/lilex";
import "./globals.css";

export const metadata = {
  title: "Jéssica Vieira | Software Developer",
  description: "Portfolio of Jéssica Vieira, software developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}