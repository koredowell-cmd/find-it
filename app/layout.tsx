import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Find It | Buy, Sell & Discover Near You',
  description: 'Ghana’s modern marketplace for products, services, properties, and buyer requests.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Find It',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#059669',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('findit_theme') === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        className={`${inter.className} bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased transition-colors duration-200`}
      >
        {/* Centered Find It Logo Watermark Background */}
        <div className="fixed inset-0 -z-10 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <div className="flex flex-col items-center gap-3 opacity-[0.07] dark:opacity-[0.06]">
            <img
              src="/icon.svg"
              alt=""
              className="w-44 h-44 sm:w-56 sm:h-56 rounded-3xl"
            />
            <span className="font-extrabold text-4xl sm:text-5xl tracking-tight text-slate-900 dark:text-white">
              Find <span className="text-emerald-600 dark:text-emerald-400">It</span>
            </span>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}