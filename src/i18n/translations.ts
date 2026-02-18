import { siteConfig } from '../config';

export const languages = {
  es: 'Español',
  en: 'English',
};

export const defaultLang = siteConfig.defaultLang;

export const ui = {
  es: {
    'nav.blog': 'Blog',
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Skills',
    'nav.education': 'Formación',
    'nav.contact': 'Contacto',

    'hero.cta.contact': 'Hablemos',
    'hero.cta.projects': 'Ver trayectoria',

    'about.label': 'Sobre mí',
    'about.stats.experience': 'Años de experiencia',
    'about.stats.repos': 'Repositorios públicos',
    'about.stats.projects': 'Proyectos entregados',

    'experience.label': 'Trayectoria',
    'experience.title': 'Experiencia profesional',
    'experience.current': 'Actual',

    'projects.label': 'Proyectos',
    'projects.title': 'Proyectos destacados',
    'projects.view': 'Ver proyecto',
    'projects.filters.label': 'Filtrar por tecnología',
    'projects.filters.all': 'Todos',
    'projects.filters.empty': 'No hay proyectos para este filtro.',

    'skills.label': 'Expertise',
    'skills.title': 'Competencias',
    'skills.analysis': 'Análisis',
    'skills.methodologies': 'Metodologías',
    'skills.technical': 'Técnico',
    'skills.tools': 'Herramientas',

    'education.label': 'Formación',
    'education.title': 'Educación y certificaciones',

    'contact.label': 'Contacto',
    'contact.title': '¿Conectamos?',
    'contact.description': 'Si buscas a alguien que entienda ambos mundos — negocio y tecnología — estaré encantado de hablar contigo.',
    'contact.cv.download': 'Descargar CV',
    'contact.cv.es': 'CV en Español',
    'contact.cv.en': 'CV in English',

    'footer.rights': 'Todos los derechos reservados.',
    'footer.made': 'Hecho con',
    'footer.and': 'y',
  },
  en: {
    'nav.blog': 'Blog',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.contact': 'Contact',

    'hero.cta.contact': "Let's talk",
    'hero.cta.projects': 'View career',

    'about.label': 'About me',
    'about.stats.experience': 'Years of experience',
    'about.stats.repos': 'Public repositories',
    'about.stats.projects': 'Projects delivered',

    'experience.label': 'Career',
    'experience.title': 'Professional experience',
    'experience.current': 'Current',

    'projects.label': 'Projects',
    'projects.title': 'Featured projects',
    'projects.view': 'View project',
    'projects.filters.label': 'Filter by technology',
    'projects.filters.all': 'All',
    'projects.filters.empty': 'No projects found for this filter.',

    'skills.label': 'Expertise',
    'skills.title': 'Competencies',
    'skills.analysis': 'Analysis',
    'skills.methodologies': 'Methodologies',
    'skills.technical': 'Technical',
    'skills.tools': 'Tools',

    'education.label': 'Education',
    'education.title': 'Education & certifications',

    'contact.label': 'Contact',
    'contact.title': 'Shall we connect?',
    'contact.description': "If you're looking for someone who understands both worlds — business and technology — I'd love to hear from you.",
    'contact.cv.download': 'Download CV',
    'contact.cv.es': 'Spanish CV',
    'contact.cv.en': 'English CV',

    'footer.rights': 'All rights reserved.',
    'footer.made': 'Made with',
    'footer.and': 'and',
  },
} as const;

export type Lang = keyof typeof ui;
type TranslationKey = keyof (typeof ui)['es'];

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  if (lang === defaultLang) {
    return path;
  }
  return `/${lang}${path}`;
}
