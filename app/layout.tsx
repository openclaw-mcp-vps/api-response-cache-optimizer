import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Response Cache Optimizer",
  description: "Automatically optimizes API response caching strategies to reduce costs and improve performance."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a6091a44-d02e-4061-8f3e-d6fe366f3e89"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
