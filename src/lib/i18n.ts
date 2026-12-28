/**
 * Interface copy for both locales. Content (projects, achievements, profile)
 * lives in the database and is owner-managed; this file only holds UI labels.
 */

export const LOCALES = ["ar", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ar";

export function isLocale(v: string): v is Locale {
  return (LOCALES as readonly string[]).includes(v);
}

export function dir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

const ar = {
  langName: "العربية",
  otherLangName: "English",
  nav: {
    work: "أعمالي",
    achievements: "إنجازاتي",
    about: "عني",
    contact: "تواصل",
  },
  hero: {
    eyebrow: "مطوّر برمجيات — تجارب تفاعلية ومشاريع مبتكرة",
    nameLine1: "أبني مواقع",
    nameLine2: "وبرمجيات وتجارب",
    nameLine3: "رقمية لا تُنسى",
    description:
      "مطوّر واجهات ومشاريع شاملة: من مواقع الشركات إلى التطبيقات التفاعلية والتجارب المدعومة بالذكاء الاصطناعي. نُسّقت بعناية، مبنية بأدقّ التفاصيل.",
    primaryCta: "استعرض أعمالي",
    secondaryCta: "تواصل معي",
    scrollHint: "اسمع للأسفل",
  },
  sections: {
    workLabel: "الأعمال المختارة",
    workTitle: "مشاريعي",
    workIntro:
      "مجموعة مختارة من المشاريع التي صممتها وبرمجتها — كل مشروع بقصته وتقنياته الخاصة.",
    achievementsLabel: "الإنجازات",
    achievementsTitle: "رحلة الإنجازات",
    achievementsIntro:
      "لحظات تسجّل المسار: برامج، شهادات، وأعمال تميّزت بجائزات وتقدير.",
    aboutLabel: "عني",
    aboutTitle: "من أنا",
    skillsTitle: "أدوات وحِرَف",
    interestsTitle: "اهتمامات وتخصصات",
    contactLabel: "تواصل",
    contactTitle: "لنصنع شيئًا يستحق الحديث",
    contactIntro:
      "متاح لمشاريع العمل الحر والتعاون والفرص المثيرة. أخبرني عن فكرتك.",
  },
  work: {
    all: "الكل",
    featured: "مميّز",
    viewProject: "عرض المشروع",
    technologies: "التقنيات",
    liveDemo: "الموقع المباشر",
    sourceCode: "الكود المصدري",
    backToWork: "كل الأعمال",
    gallery: "لمحات من المشروع",
    about: "عن المشروع",
    date: "تاريخ المشروع",
    noProjects: "لا توجد مشاريع منشورة بعد.",
    emptyFiltered: "لا توجد مشاريع في هذا التصنيف بعد.",
  },
  contact: {
    emailMe: "راسلني عبر البريد",
    viaEmail: "عبر البريد الإلكتروني:",
    socials: "على الشبكات",
    formTitle: "أو اترك رسالة",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formMessage: "رسالتك",
    formSend: "إرسال الرسالة",
    formSending: "جارٍ الإرسال…",
    formSuccess: "وصلت رسالتك، شكرًا لك! سأراجعها قريبًا.",
    formError: "عذرًا، حدث خطأ أثناء الإرسال. جرّب مرة أخرى أو راسلني مباشرة.",
    formRequired: "يرجى إكمال جميع الحقول.",
  },
  footer: {
    madeWith: "صُمم وبُرمج بعناية",
    allRights: "جميع الحقوق محفوظة",
    backTop: "العودة للأعلى",
  },
  misc: {
    loading: "جارٍ التحميل…",
    empty: "لا يوجد محتوى بعد",
    error: "حدث خطأ",
    notFoundTitle: "الصفحة غير موجودة",
    notFoundHint: "الرابط الذي فتحته غير موجود. جرّب العودة للرئيسية.",
    goHome: "العودة للرئيسية",
  },
};

const en: typeof ar = {
  langName: "English",
  otherLangName: "العربية",
  nav: {
    work: "Work",
    achievements: "Achievements",
    about: "About",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Developer — interactive experiences & ambitious software",
    nameLine1: "I build websites,",
    nameLine2: "software and digital",
    nameLine3: "experiences worth remembering",
    description:
      "Frontend-focused, full-stack developer: from polished product websites to interactive apps and AI-powered experiments. Carefully art-directed, engineered to the last detail.",
    primaryCta: "Explore my work",
    secondaryCta: "Contact me",
    scrollHint: "Scroll",
  },
  sections: {
    workLabel: "SELECTED WORK",
    workTitle: "Projects",
    workIntro:
      "A curated set of projects I designed and built — each with its own story and engineering.",
    achievementsLabel: "ACHIEVEMENTS",
    achievementsTitle: "Track record",
    achievementsIntro:
      "Moments that mark the path: programs, certifications, and work that earned recognition.",
    aboutLabel: "ABOUT",
    aboutTitle: "Who I am",
    skillsTitle: "Craft & tools",
    interestsTitle: "Focus & interests",
    contactLabel: "CONTACT",
    contactTitle: "Let's build something worth talking about",
    contactIntro:
      "Available for freelance projects, collaborations and exciting opportunities. Tell me about your idea.",
  },
  work: {
    all: "All",
    featured: "Featured",
    viewProject: "View project",
    technologies: "Technologies",
    liveDemo: "Live site",
    sourceCode: "Source code",
    backToWork: "All work",
    gallery: "From the project",
    about: "About the project",
    date: "Project date",
    noProjects: "No published projects yet.",
    emptyFiltered: "No projects in this category yet.",
  },
  contact: {
    emailMe: "Email me directly",
    viaEmail: "Via email:",
    socials: "On the web",
    formTitle: "Or leave a message",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Your message",
    formSend: "Send message",
    formSending: "Sending…",
    formSuccess: "Your message arrived — thank you! I'll get back to you soon.",
    formError: "Something went wrong while sending. Try again, or email me directly.",
    formRequired: "Please fill in all fields.",
  },
  footer: {
    madeWith: "Design & code built with care",
    allRights: "All rights reserved",
    backTop: "Back to top",
  },
  misc: {
    loading: "Loading…",
    empty: "Nothing here yet",
    error: "Something went wrong",
    notFoundTitle: "Page not found",
    notFoundHint: "The link you followed doesn't exist. Try going back home.",
    goHome: "Back home",
  },
};

export const dictionaries: Record<Locale, typeof ar> = { ar, en };

export function t(locale: Locale): typeof ar {
  return dictionaries[locale] ?? dictionaries.ar;
}
