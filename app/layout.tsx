
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Backlog as Code',
  description: 'Visual interface for your backlog',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
