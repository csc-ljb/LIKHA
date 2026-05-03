import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LIKHA - CSC Appointment Workflow",
  description: "Civil Service Commission Appointment Workflow Prototype",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main className="container" style={{ padding: '2rem 1rem' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
