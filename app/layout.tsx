import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookLocal RO – Rezervări simple pentru afaceri locale",
  description: "Platformă de rezervări online simplă și curată pentru IMM-uri din România.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
