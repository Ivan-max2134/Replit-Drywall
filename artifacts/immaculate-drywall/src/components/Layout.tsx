import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { CookieNotice } from "@/components/CookieNotice";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg focus:font-bold">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 flex flex-col pb-20 md:pb-0">
        {children}
      </main>
      <Footer />
      <MobileCallBar />
      <CookieNotice />
    </div>
  );
}
