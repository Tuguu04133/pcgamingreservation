import type { Metadata } from "next";
import "./globals.css";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "PC Захиалгын Арена",
  description: "Төлбөр, баримт, QR, админ самбартай туршилтын PC тоглоомын төвийн захиалгын систем.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
