import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { CookieNotice } from "@/components/CookieNotice";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      <Navbar />
      <main className="flex-1 flex flex-col pb-20 md:pb-0">
        {children}
      </main>
      <Footer />
      <MobileCallBar />
      <CookieNotice />
    </div>
  );
}
