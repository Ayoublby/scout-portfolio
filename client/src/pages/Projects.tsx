import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, Github, Globe, Smartphone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const projects = {
  web: [
    {
      id: 1,
      title: { ar: "ISTAQAMA", en: "ISTAQAMA" },
      description: { ar: "موقع ديني", en: "Religious Website" },
      tags: ["JavaScript", "CSS", "HTML", "API Integration", "JSON"],
      image: "/images/istaqama_og.png",
      link: "https://istaqama.vercel.app/",
      github: "#"
    },
    {
      id: 2,
      title: { ar: "GameVault", en: "GameVault" },
      description: { ar: "موقع خاص بتحميل الألعاب", en: "Game Download Website" },
      tags: ["JavaScript", "CSS", "HTML"],
      image: "/images/Gamevolte.png",
      link: "https://gamevolte.vercel.app/",
      github: "#"
    },
    {
      id: 3,
      title: { ar: "NEW LOOK", en: "NEW LOOK" },
      description: { ar: "متجر إلكتروني لبيع قمصان كرة القدم", en: "Football Jerseys E-commerce Store" },
      tags: ["JavaScript", "CSS", "HTML", "JSON"],
      image: "/images/og_image_new_look_refined.png",
      link: "https://new-look-ten.vercel.app/",
      github: "#"
    },
    {
      id: 4,
      title: { ar: "Grow a Garden Guide", en: "Grow a Garden Guide" },
      description: { ar: "موقع إلكتروني لماب في لعبة روبلوكس مع واجهة مخصصة للهاتف", en: "Roblox Map Guide Website with Mobile Interface" },
      tags: ["JavaScript", "CSS", "HTML"],
      image: "/images/og_image.png",
      link: "https://grow-a-garden-guide.vercel.app/",
      github: "#"
    },
    {
      id: 5,
      title: { ar: "Solivo", en: "Solivo" },
      description: { ar: "موقع تواصل اجتماعي (قيد التطوير)", en: "Social Media Platform (Under Development)" },
      tags: ["JavaScript", "CSS", "HTML"],
      image: "/images/solivo.png",
      link: "https://solivo.vercel.app/",
      github: "#"
    },
    {
      id: 6,
      title: { ar: "Hista Store", en: "Hista Store" },
      description: { ar: "موقع لشحن الألعاب والتطبيقات", en: "Games & Apps Top-up Store" },
      tags: ["React", "Vite", "JavaScript", "CSS", "HTML", "JSON"],
      image: "/images/hista_store.png",
      link: "https://hista-store.vercel.app/",
      github: "#"
    },
    {
      id: 7,
      title: { ar: "Full Store", en: "Full Store" },
      description: { ar: "متجر إلكتروني لبيع المنتجات المتنوعة", en: "General E-commerce Store" },
      tags: ["JavaScript", "CSS", "HTML", "JSON"],
      image: "/images/1.jpg",
      link: "https://full-store-peach.vercel.app/index.html",
      github: "#"
    }
  ],
  apps: [
    // Currently no mobile apps in the provided data, keeping empty or adding placeholders if needed
    // For now, we can display a message or keep it empty
  ]
};

export default function Projects() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="border-b-4 border-double border-[#3E2723] dark:border-[#F0E68C] pb-4 mb-8 inline-block">
        <h1 className="text-4xl md:text-5xl font-bold text-[#3E2723] dark:text-[#F0E68C] uppercase tracking-widest">
          {t('projects.title')}
        </h1>
      </div>

      <Tabs defaultValue="web" className="w-full">
        <TabsList className="grid w-full md:w-[400px] grid-cols-2 bg-[#F0E68C] dark:bg-[#3E2723] border-2 border-[#3E2723] dark:border-[#F0E68C] p-1 h-auto">
          <TabsTrigger 
            value="web" 
            className="data-[state=active]:bg-[#556B2F] data-[state=active]:text-[#FFFDD0] text-[#3E2723] dark:text-[#F0E68C] font-bold uppercase tracking-wider py-2 active:scale-95 transition-transform"
          >
            <Globe className="w-4 h-4 mx-2" /> {t('projects.web')}
          </TabsTrigger>
          <TabsTrigger 
            value="apps" 
            className="data-[state=active]:bg-[#556B2F] data-[state=active]:text-[#FFFDD0] text-[#3E2723] dark:text-[#F0E68C] font-bold uppercase tracking-wider py-2 active:scale-95 transition-transform"
          >
            <Smartphone className="w-4 h-4 mx-2" /> {t('projects.apps')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="web" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.web.map((project) => (
              <ProjectCard key={project.id} project={project} language={language} t={t} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="apps" className="mt-8">
          <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-[#3E2723]/30 dark:border-[#F0E68C]/30 rounded-lg bg-[#FFFDD0]/50 dark:bg-[#1E1E1E]/50">
            <Smartphone className="w-16 h-16 text-[#556B2F] dark:text-[#F0E68C] mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-[#3E2723] dark:text-[#F0E68C] mb-2">
              {language === 'ar' ? 'لا توجد تطبيقات حالياً' : 'No Apps Currently'}
            </h3>
            <p className="text-[#3E2723]/70 dark:text-[#FFFFFF]/70">
              {language === 'ar' ? 'جاري العمل على مشاريع جديدة...' : 'Working on new projects...'}
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ProjectCard({ project, language, t }: { project: any, language: string, t: any }) {
  return (
    <Card className="group bg-[#FFFDD0] dark:bg-[#1E1E1E] border-2 border-[#3E2723] dark:border-[#F0E68C] shadow-[6px_6px_0px_0px_rgba(85,107,47,0.4)] dark:shadow-[6px_6px_0px_0px_rgba(240,230,140,0.4)] hover:shadow-[8px_8px_0px_0px_rgba(85,107,47,0.6)] transition-all duration-300 overflow-hidden active:scale-[0.99] active:shadow-[2px_2px_0px_0px_rgba(85,107,47,0.6)]">
      <div className="h-48 bg-[#F0E68C] dark:bg-[#2C2C2C] relative overflow-hidden border-b-2 border-[#3E2723] dark:border-[#F0E68C] flex items-center justify-center">
        <div className="absolute inset-0 bg-[#556B2F]/10 group-hover:bg-transparent transition-colors duration-300" />
        <img src={project.image} alt={project.title[language]} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
      </div>
      
      <CardHeader>
        <CardTitle className="text-2xl text-[#3E2723] dark:text-[#F0E68C] group-hover:text-[#CD5C5C] transition-colors">
          {project.title[language]}
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <p className="text-[#3E2723]/80 dark:text-[#FFFFFF]/80 font-mono mb-4 min-h-[3rem]">
          {project.description[language]}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <Badge key={tag} variant="secondary" className="bg-[#556B2F]/10 dark:bg-[#F0E68C]/10 text-[#556B2F] dark:text-[#F0E68C] border border-[#556B2F]/20 dark:border-[#F0E68C]/20">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between border-t-2 border-dashed border-[#3E2723]/20 dark:border-[#F0E68C]/20 pt-4">
        {/* Removed GitHub link as it's not in the provided data, or we can use a placeholder if needed */}
        <div className="flex-1"></div> 
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-2 text-[#3E2723] dark:text-[#F0E68C] hover:text-[#556B2F] font-bold text-sm uppercase tracking-wider transition-colors active:scale-95"
        >
          {t('projects.preview')} <ExternalLink size={16} />
        </a>
      </CardFooter>
    </Card>
  );
}
