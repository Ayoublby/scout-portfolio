import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Binoculars, Award, MapPin, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

export default function Home() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Hero Section: Field Report Header */}
      <div className="relative bg-[#FFFDD0] dark:bg-[#1E1E1E] p-8 border-4 border-double border-[#3E2723] dark:border-[#F0E68C] shadow-xl rotate-1 max-w-2xl mx-auto md:mx-0 transition-colors duration-300">
        <div className="absolute -top-4 -left-4 bg-[#CD5C5C] text-white px-4 py-1 transform -rotate-3 shadow-md font-bold uppercase tracking-widest">
          {t('home.profile_id')}
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#556B2F] dark:border-[#F0E68C] overflow-hidden shrink-0 shadow-inner bg-[#F0E68C] dark:bg-[#3E2723]">
            <img src="/images/badge_about.png" alt="Profile" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
          </div>
          
          <div className={`space-y-4 text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
            <h1 className="text-4xl md:text-5xl font-bold text-[#3E2723] dark:text-[#F0E68C] leading-tight">
              {language === 'ar' ? (
                'أيوب أبوعائشة عمران'
              ) : (
                <div className="flex flex-col items-start leading-none">
                  <span className="text-5xl md:text-6xl tracking-tight">Ayoub</span>
                  <span className="text-3xl md:text-4xl opacity-90 font-light tracking-wide mt-1">Abuaisha Omran</span>
                </div>
              )}
            </h1>
            <p className="text-lg md:text-xl text-[#3E2723]/80 dark:text-[#F0E68C]/80 font-mono leading-relaxed">
              {t('home.role')}
            </p>
            
            <div className={`flex flex-wrap gap-4 justify-center ${language === 'ar' ? 'md:justify-start' : 'md:justify-start'}`}>
              <div className="flex items-center gap-2 bg-[#556B2F]/10 dark:bg-[#F0E68C]/10 px-3 py-1 rounded-full border border-[#556B2F]/20 dark:border-[#F0E68C]/20">
                <MapPin className="w-4 h-4 text-[#556B2F] dark:text-[#F0E68C]" />
                <span className="text-sm font-bold text-[#556B2F] dark:text-[#F0E68C]">{t('home.location')}</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FFDB58] px-3 py-1 rounded-full border border-[#3E2723] shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#3E2723]" />
                <span className="text-sm font-bold text-[#3E2723]">{t('home.available')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Current Mission Card */}
        <Card className="bg-[#FFFDD0] dark:bg-[#1E1E1E] border-2 border-dashed border-[#556B2F] dark:border-[#F0E68C] shadow-lg transform -rotate-1 hover:rotate-0 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#556B2F] dark:text-[#F0E68C]">
              <Binoculars className="w-6 h-6" />
              {t('home.current_goal')}
            </CardTitle>
          </CardHeader>
          <CardContent className="font-mono text-[#3E2723] dark:text-[#FFFFFF]">
            <p>
              {t('home.goal_desc')}
            </p>
          </CardContent>
        </Card>

        {/* Tools Card */}
        <Card className="bg-[#FFFDD0] dark:bg-[#1E1E1E] border-2 border-dashed border-[#CD5C5C] shadow-lg transform rotate-1 hover:rotate-0 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#CD5C5C]">
              <Award className="w-6 h-6" />
              {t('home.tech_tools')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git", "GitHub", "Figma"].map((tool) => (
                <span 
                  key={tool} 
                  className="px-2 py-1 bg-[#FFFDD0] dark:bg-[#2C2C2C] border border-[#3E2723] dark:border-[#F0E68C] text-[#3E2723] dark:text-[#F0E68C] text-sm font-bold font-mono shadow-[2px_2px_0px_0px_rgba(62,39,35,1)] dark:shadow-[2px_2px_0px_0px_rgba(240,230,140,1)] cursor-pointer active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all hover:bg-[#F0E68C] dark:hover:bg-[#3E2723]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Call to Action */}
      <div className={`text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'} pt-8`}>
        <Link href="/contact">
          <Button className="bg-[#CD5C5C] hover:bg-[#B22222] text-white text-xl px-8 py-6 rounded-none border-2 border-[#3E2723] dark:border-[#F0E68C] shadow-[4px_4px_0px_0px_rgba(62,39,35,1)] dark:shadow-[4px_4px_0px_0px_rgba(240,230,140,1)] hover:shadow-[2px_2px_0px_0px_rgba(62,39,35,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all font-bold uppercase tracking-widest">
            {t('home.contact_btn')}
          </Button>
        </Link>
      </div>

    </div>
  );
}
