import { cn } from "@/lib/utils";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Home, FolderGit2, Award, Mail } from "lucide-react";

interface BadgeProps {
  to: string;
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

const Badge = ({ to, icon: Icon, label, active }: BadgeProps) => {
  return (
    <Link href={to}>
      <div className={cn(
        "badge-item group flex flex-col items-center justify-center cursor-pointer",
        active ? "scale-110" : "opacity-90 hover:opacity-100"
      )}>
        <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full shadow-lg transition-all duration-300 group-hover:shadow-xl border-2 border-dashed border-[#8B4513]/30 dark:border-[#F0E68C]/30 bg-[#F0E68C] dark:bg-[#3E2723] flex items-center justify-center overflow-hidden">
          <Icon className="w-6 h-6 md:w-8 md:h-8 text-[#3E2723] dark:text-[#F0E68C]" />
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <span className="mt-1 px-1 py-0.5 bg-[#FFFDD0] dark:bg-[#2C2C2C] text-[#3E2723] dark:text-[#F0E68C] text-[10px] md:text-xs font-bold uppercase tracking-widest border border-[#3E2723] dark:border-[#F0E68C] shadow-sm group-hover:scale-105 transition-transform">
          {label}
        </span>
      </div>
    </Link>
  );
};

export function SashNavigation() {
  const [location] = useLocation();
  const { t } = useLanguage();

  const badges = [
    { to: "/", label: t('nav.home'), icon: Home },
    { to: "/projects", label: t('nav.projects'), icon: FolderGit2 },
    { to: "/skills", label: t('nav.skills'), icon: Award },
    { to: "/contact", label: t('nav.contact'), icon: Mail },
  ];

  return (
    <div className="sash-container" dir="ltr">
      <nav className="sash">
        {badges.map((badge) => (
          <Badge 
            key={badge.to}
            {...badge}
            active={location === badge.to}
          />
        ))}
      </nav>
    </div>
  );
}
