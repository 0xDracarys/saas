import { Providers } from './providers';
import './globals.css';

export const metadata = {
  title: 'n8n AI Architect',
  description: 'Deterministic Natural Language Generation for n8n workflows',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
