import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnGuard – Predict Customer Churn Early",
  description: "Connect to your analytics and CRM to identify at-risk customers before they leave. Built for B2B SaaS startups with $10k+ MRR."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="06a5f5eb-2cca-4960-811e-6e16610fc023"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
