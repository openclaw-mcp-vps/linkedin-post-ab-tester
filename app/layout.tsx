import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkedIn Post A/B Tester – Maximize Engagement",
  description: "A/B test your LinkedIn posts with small audiences before full publication. Track engagement metrics and publish winners. Built for B2B marketers and thought leaders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="157e66f1-8269-4c86-8e64-5ae1c8d393ac"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
