import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="bg-[#F0E68C] dark:bg-[#3E2723] border-2 border-[#3E2723] dark:border-[#F0E68C] text-[#3E2723] dark:text-[#F0E68C] hover:bg-[#FFDB58] dark:hover:bg-[#556B2F] rounded-full px-3 h-10 shadow-[2px_2px_0px_0px_rgba(62,39,35,1)] dark:shadow-[2px_2px_0px_0px_rgba(240,230,140,1)] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none transition-all font-bold font-mono"
    >
      {language === 'ar' ? 'EN' : 'عربي'}
    </Button>
  );
}
