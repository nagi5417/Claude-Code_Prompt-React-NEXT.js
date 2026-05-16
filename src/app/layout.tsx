import type { Metadata } from 'next';
import '@/app/globals.css';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { PageTransition } from '@/components/PageTransition';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'MIND LOG',
  description: 'AIが支える、心の記録',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body>
        <div className="min-h-screen bg-background font-sans flex">
          <Sidebar />
          <div className="flex-1 flex flex-col min-h-screen min-w-0">
            <main className="flex-1 pb-24 md:pb-8">
              <div className="max-w-3xl mx-auto w-full">
                <PageTransition>{children}</PageTransition>
              </div>
            </main>
          </div>
          <MobileNav />
          <Toaster position="top-center" />
        </div>
      </body>
    </html>
  );
}
