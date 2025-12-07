import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="bg-[#F0E68C] dark:bg-[#3E2723] border-2 border-[#3E2723] dark:border-[#F0E68C] text-[#3E2723] dark:text-[#F0E68C] hover:bg-[#FFDB58] dark:hover:bg-[#556B2F] rounded-full w-10 h-10 shadow-[2px_2px_0px_0px_rgba(62,39,35,1)] dark:shadow-[2px_2px_0px_0px_rgba(240,230,140,1)] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none transition-all"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
