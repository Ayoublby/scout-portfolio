import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";

export default function Skills() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const skillCategories = [
    {
      title: t('skills.frontend'),
      skills: [
        { name: "HTML", level: "Expert", icon: "/images/html-icon-processed.png" },
        { name: "CSS", level: "Expert", icon: "/images/icon_css.png" },
        { name: "JavaScript", level: "Advanced", icon: "/images/js_icon_new_v2.png" },
        { name: "React", level: "Expert", icon: "/images/icon_react.png" },
      ]
    },
    {
      title: t('skills.backend'),
      skills: [
        { name: "Node.js", level: "Intermediate", icon: "/images/icon_nodejs.png" },
        { name: "SQL", level: "Intermediate", icon: theme === 'dark' ? "/images/sql-icon-dark.png" : "/images/sql-icon-custom.png" },
      ]
    },
    {
      title: t('skills.tools'),
      skills: [
        { name: "Git", level: "Advanced", icon: "/images/icon_git.png" },
        { name: "GitHub", level: "Advanced", icon: "/images/icon_github.png" },
        { name: "Figma", level: "Intermediate", icon: "/images/icon_figma.png" },
      ]
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center md:text-right border-b-4 border-double border-[#3E2723] dark:border-[#F0E68C] pb-4 inline-block">
        <h1 className="text-4xl md:text-5xl font-bold text-[#3E2723] dark:text-[#F0E68C] uppercase tracking-widest">
          {t('skills.title')}
        </h1>
      </div>

      <div className="grid gap-12">
        {skillCategories.map((category, index) => (
          <div key={index} className="space-y-6">
            <h2 className="text-2xl font-bold text-[#556B2F] dark:text-[#F0E68C] flex items-center gap-2">
              <span className="w-8 h-1 bg-[#CD5C5C] inline-block"></span>
              {category.title}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {category.skills.map((skill) => (
                <HoverCard key={skill.name}>
                  <HoverCardTrigger asChild>
                    <div className="group cursor-pointer flex flex-col items-center gap-2 active:scale-95 transition-transform duration-100">
                      {/* Skill Badge */}
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#F0E68C] dark:bg-[#3E2723] border-4 border-dashed border-[#8B4513] dark:border-[#F0E68C] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:shadow-xl group-hover:bg-[#FFDB58] dark:group-hover:bg-[#556B2F] transition-all duration-300 relative overflow-hidden active:shadow-inner">
                        <img 
                          src={skill.icon} 
                          alt={skill.name} 
                          className="w-12 h-12 md:w-14 md:h-14 object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:rotate-6" 
                        />
                        {/* Thread texture overlay */}
                        <div className="absolute inset-0 bg-[url('/images/sash_texture.png')] opacity-30 mix-blend-multiply pointer-events-none" />
                      </div>
                      <span className="font-bold text-[#3E2723] dark:text-[#F0E68C] text-sm uppercase tracking-wider group-hover:text-[#CD5C5C] transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-48 bg-[#FFFDD0] dark:bg-[#2F4F4F] border-2 border-[#3E2723] dark:border-[#F0E68C]">
                    <div className="text-center">
                      <h4 className="font-bold text-[#3E2723] dark:text-[#F0E68C] mb-1">{skill.name}</h4>
                      <div className="w-full bg-[#3E2723]/10 dark:bg-[#F0E68C]/10 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#556B2F] dark:bg-[#F0E68C] h-full w-3/4" />
                      </div>
                      <span className="text-xs text-[#556B2F] dark:text-[#F0E68C] mt-1 block">{skill.level}</span>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
