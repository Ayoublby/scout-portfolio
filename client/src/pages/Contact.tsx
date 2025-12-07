import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Mail, Send, Phone, Github, Linkedin, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `New Message from ${formData.name} - Portfolio Contact`;
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    window.location.href = `mailto:ayoubly1111@gmail.com?subject=${subject}&body=${body}`;
  };

  const socialLinks = [
    {
      name: "WhatsApp",
      icon: <Phone className="w-6 h-6" />,
      link: "https://wa.me/218944661136",
      display: "+218944661136",
      color: "bg-[#25D366]"
    },
    {
      name: "Email",
      icon: <Mail className="w-6 h-6" />,
      link: "mailto:ayoubly1111@gmail.com",
      display: "ayoubly1111@gmail.com",
      color: "bg-[#EA4335]"
    },
    {
      name: "GitHub",
      icon: <Github className="w-6 h-6" />,
      link: "https://github.com/Ayoublby",
      display: "Ayoublby",
      color: "bg-[#333]"
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-6 h-6" />,
      link: "https://www.linkedin.com/in/ay%C3%B8ub-ly-7647b9383?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      display: "AYØUB LY",
      color: "bg-[#0077B5]"
    },
    {
      name: "Facebook",
      icon: <Facebook className="w-6 h-6" />,
      link: "https://www.facebook.com/ay.ub.142746",
      display: "AYØUB",
      color: "bg-[#1877F2]"
    },
    {
      name: "Instagram",
      icon: <Instagram className="w-6 h-6" />,
      link: "https://www.instagram.com/aoo.0b?igsh=MTB3bG9vYm1kcnowMA==",
      display: "@aoo.0b",
      color: "bg-[#E4405F]"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto">
      
      <div className={`text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'} border-b-4 border-double border-[#3E2723] dark:border-[#F0E68C] pb-4 mb-8 inline-block`}>
        <h1 className="text-4xl md:text-5xl font-bold text-[#3E2723] dark:text-[#F0E68C] uppercase tracking-widest">
          {t('contact.title')}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        
        {/* Contact Info - Stamp Style */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-[#F0E68C] dark:bg-[#2C2C2C] p-6 border-2 border-dashed border-[#3E2723] dark:border-[#F0E68C] shadow-md rotate-1">
            <h3 className="text-xl font-bold text-[#3E2723] dark:text-[#F0E68C] mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" /> {t('contact.address_title')}
            </h3>
            <p className="font-mono text-[#3E2723]/80 dark:text-[#FFFFFF]/80 text-sm leading-relaxed">
              {t('contact.address_val')}
            </p>
          </div>

          <div className="bg-[#FFFDD0] dark:bg-[#1E1E1E] p-6 border-2 border-dashed border-[#556B2F] dark:border-[#F0E68C] shadow-md -rotate-1">
            <h3 className="text-xl font-bold text-[#556B2F] dark:text-[#F0E68C] mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5" /> {t('contact.info_title')}
            </h3>
            <div className="font-mono text-[#3E2723]/80 dark:text-[#FFFFFF]/80 text-sm space-y-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#CD5C5C] transition-colors group"
                >
                  <div className={`w-8 h-8 flex items-center justify-center rounded-full text-white shadow-sm transition-transform group-hover:scale-110 ${social.color}`}>
                    {social.icon}
                  </div>
                  <span className="text-xs font-bold">{social.display}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form - Letter Style */}
        <div className="md:col-span-3">
          <div className="bg-[#FFFDD0] dark:bg-[#1E1E1E] p-8 border-2 border-[#3E2723] dark:border-[#F0E68C] shadow-lg relative">
            {/* Stamp Decoration */}
            <div className={`absolute -top-4 ${language === 'ar' ? '-left-4' : '-right-4'} w-20 h-24 bg-[#CD5C5C] border-4 border-white dark:border-[#333] shadow-md transform ${language === 'ar' ? '-rotate-6' : 'rotate-6'} flex items-center justify-center`}>
              <div className="w-16 h-20 border-2 border-dashed border-white/50 flex items-center justify-center">
                <Send className="text-white w-8 h-8" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div className="space-y-2">
                <label className="text-[#3E2723] dark:text-[#F0E68C] font-bold uppercase tracking-wider text-sm">
                  {t('contact.form_name')}
                </label>
                <Input 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-transparent border-b-2 border-[#3E2723]/20 dark:border-[#F0E68C]/20 border-t-0 border-x-0 rounded-none focus-visible:ring-0 focus-visible:border-[#556B2F] px-0 text-[#3E2723] dark:text-[#FFFFFF] font-mono" 
                  placeholder="..." 
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[#3E2723] dark:text-[#F0E68C] font-bold uppercase tracking-wider text-sm">
                  {t('contact.form_email')}
                </label>
                <Input 
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-transparent border-b-2 border-[#3E2723]/20 dark:border-[#F0E68C]/20 border-t-0 border-x-0 rounded-none focus-visible:ring-0 focus-visible:border-[#556B2F] px-0 text-[#3E2723] dark:text-[#FFFFFF] font-mono" 
                  placeholder="..." 
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[#3E2723] dark:text-[#F0E68C] font-bold uppercase tracking-wider text-sm">
                  {t('contact.form_message')}
                </label>
                <Textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="bg-[#F0E68C]/10 dark:bg-[#2C2C2C] border-2 border-[#3E2723]/10 dark:border-[#F0E68C]/10 min-h-[150px] focus-visible:ring-0 focus-visible:border-[#556B2F] text-[#3E2723] dark:text-[#FFFFFF] font-mono resize-none" 
                  placeholder="..." 
                />
              </div>

              <div className={`pt-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <Button type="submit" className="bg-[#556B2F] hover:bg-[#3E2723] text-[#FFFDD0] font-bold uppercase tracking-widest px-8 py-2 shadow-md transition-all hover:translate-y-1">
                  <Send className="w-4 h-4 mx-2" /> {t('contact.send_btn')}
                </Button>
                <p className="text-xs text-[#3E2723]/60 dark:text-[#F0E68C]/60 mt-2 font-mono">
                  {language === 'ar' ? '* سيتم فتح تطبيق البريد الإلكتروني الخاص بك لإرسال الرسالة' : '* This will open your email client to send the message'}
                </p>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
