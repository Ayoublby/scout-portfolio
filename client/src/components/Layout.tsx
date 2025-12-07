import { SashNavigation } from "./SashNavigation";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

export function Layout({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  
  return (
    <div className="min-h-screen w-full overflow-x-hidden relative bg-background text-foreground transition-colors duration-300">
      <SashNavigation />
      
      {/* Top Controls - Positioned based on language */}
      <div className={`fixed top-4 z-50 flex gap-2 ${language === 'ar' ? 'left-6' : 'right-6'}`}>
        <LanguageToggle />
        <ThemeToggle />
      </div>
      
      {/* Content Wrapper - Always pushed from left because sash is fixed on left */}
      <div className="relative z-10 pb-24 md:pb-0 md:pl-[140px] min-h-screen transition-all duration-500">
        <main className="container py-16 md:py-24">
          {children}
        </main>
      </div>
      
      {/* Decorative Background Elements */}
      <div className="fixed top-0 right-0 w-full h-full pointer-events-none z-0 opacity-10 dark:opacity-5" 
           style={{ backgroundImage: 'url("/images/hero_bg.png")', backgroundSize: 'cover', backgroundPosition: 'center' }} 
      />
    </div>
  );
}
