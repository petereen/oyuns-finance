import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import '../../globals.css';

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: '404',
  robots: { index: false, follow: false, nocache: true },
};

// Separate root layout: no navbar or footer while the website is switched off.
export default async function OfflineLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <html lang={lang === 'ru' ? 'ru' : 'mn'}>
      <body className={`${montserrat.variable} font-sans antialiased`} suppressHydrationWarning>
        {/* No navbar here, so the page fills the whole screen. */}
        <main className="[&>section]:min-h-svh">{children}</main>
      </body>
    </html>
  );
}
