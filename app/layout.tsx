import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nexus — The Future of Productivity',
  description: 'Streamline your workflow, supercharge your team, and scale your business with Nexus — the all-in-one platform built for modern teams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
