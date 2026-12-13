import type { Metadata } from "next";
import { Navigation } from "./navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudyTracker",
  description: "Каркаси екранів навчального трекера.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk">
      <body>
        <header className="site-header">
          <p className="brand"><strong>StudyTracker</strong></p>
          <Navigation />
        </header>
        {children}
      </body>
    </html>
  );
}
