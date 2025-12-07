import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const translations = {
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.projects': 'المشاريع',
    'nav.skills': 'المهارات',
    'nav.contact': 'تواصل',
    
    // Home
    'home.profile_id': 'نبذة عني',
    'home.role': 'مطور ويب | مصمم واجهات',
    'home.location': 'ترهونة، ليبيا',
    'home.available': 'متاح للعمل',
    'home.current_goal': 'الهدف الحالي',
    'home.goal_desc': 'بناء تجارب ويب حديثة ومبتكرة تجمع بين الجماليات الكلاسيكية والتقنيات المتطورة. أسعى دائماً لتعلم تقنيات جديدة وتطوير مهاراتي البرمجية.',
    'home.tech_tools': 'التقنيات والأدوات',
    'home.contact_btn': 'تواصل معي للعمل',
    
    // Projects
    'projects.title': 'معرض الأعمال',
    'projects.web': 'مواقع الويب',
    'projects.apps': 'التطبيقات',
    'projects.source': 'كود المصدر',
    'projects.preview': 'معاينة حية',
    
    // Skills
    'skills.title': 'المهارات التقنية',
    'skills.frontend': 'تطوير الواجهات',
    'skills.backend': 'الخلفية والبيانات',
    'skills.tools': 'الأدوات والتقنيات',
    
    // Contact
    'contact.title': 'تواصل معي',
    'contact.address_title': 'العنوان',
    'contact.address_val': 'ترهونة، ليبيا',
    'contact.info_title': 'معلومات الاتصال',
    'contact.form_name': 'الاسم الكامل',
    'contact.form_email': 'البريد الإلكتروني',
    'contact.form_message': 'الرسالة',
    'contact.send_btn': 'إرسال الرسالة',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    
    // Home
    'home.profile_id': 'About Me',
    'home.role': 'Web Developer | UI Designer',
    'home.location': 'Tarhuna, Libya',
    'home.available': 'Open to Work',
    'home.current_goal': 'Current Goal',
    'home.goal_desc': 'Building modern and innovative web experiences that combine classic aesthetics with cutting-edge technologies. Always seeking to learn new technologies and improve my programming skills.',
    'home.tech_tools': 'Tech & Tools',
    'home.contact_btn': 'Contact Me',
    
    // Projects
    'projects.title': 'Portfolio',
    'projects.web': 'Websites',
    'projects.apps': 'Applications',
    'projects.source': 'Source Code',
    'projects.preview': 'Live Preview',
    
    // Skills
    'skills.title': 'Technical Skills',
    'skills.frontend': 'Frontend Development',
    'skills.backend': 'Backend & Data',
    'skills.tools': 'Tools & Technologies',
    
    // Contact
    'contact.title': 'Contact Me',
    'contact.address_title': 'Address',
    'contact.address_val': 'Tarhuna, Libya',
    'contact.info_title': 'Contact Info',
    'contact.form_name': 'Full Name',
    'contact.form_email': 'Email Address',
    'contact.form_message': 'Message',
    'contact.send_btn': 'Send Message',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir: language === 'ar' ? 'rtl' : 'ltr' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
