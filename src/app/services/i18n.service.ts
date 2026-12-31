import { Injectable, signal, computed } from '@angular/core';

export type Lang = 'en' | 'es' | 'pt';

export interface Translations {
  role: string;
  profileAlt: string;
  bio: string;
  working: string;
  contractor: string;
  controls: {
    languageSelector: string;
    switchLanguage: string;
    colorSelector: string;
    useColorTheme: string;
    colorNames: Record<string, string>;
    switchColor: string;
    nextBackground: string;
    enableAnimations: string;
    disableAnimations: string;
    switchToDarkTheme: string;
    switchToLightTheme: string;
    openNewTab: string;
  };
  portfolio: {
    back: string;
    title: string;
    intro: string;
    githubText: string;
    githubLabel: string;
    disclaimer: string;
    aria: string;
    filterAria: string;
    tagsAria: string;
    tags: {
      work: string;
      personal: string;
      academic: string;
    };
  };
    cards: {
      software: string;
    blog: string;
    linkedin: string;
  };
}

const translations: Record<Lang, Translations> = {
  en: {
    role: 'Front-End Software Engineer · Product Engineer',
    profileAlt: 'Photo of João Rafael Silva',
    bio: 'I build intuitive digital products with a focus on frontend engineering and usability.\nMy background in human-computer interaction research informs my approach to product development.',
    working: 'Currently working as a Senior Software Engineer at',
    contractor: 'through',
    controls: {
      languageSelector: 'Language selector',
      switchLanguage: 'Switch to {lang}',
      colorSelector: 'Accent color selector',
      useColorTheme: 'Use this accent color and randomize the background animation',
      colorNames: { blue: 'Blue', orange: 'Orange', red: 'Red', green: 'Green' },
      switchColor: 'Use {color} theme',
      nextBackground: 'Next background animation',
      enableAnimations: 'Enable animations',
      disableAnimations: 'Disable animations',
      switchToDarkTheme: 'Switch to dark theme',
      switchToLightTheme: 'Switch to light theme',
      openNewTab: 'opens in a new tab',
    },
    portfolio: {
      back: 'Home',
      title: 'Portfolio',
      intro: 'A selection of enterprise, personal, and academic projects spanning banking, mobility, healthcare, and product research.',
      githubText: 'Explore more of my code and experiments on my',
      githubLabel: 'GitHub profile',
      disclaimer: 'Projects tagged as Work are the property of their respective companies, with all rights reserved. I contributed to them while working with or for those companies.',
      aria: 'Software projects',
      filterAria: 'Project filters',
      tagsAria: 'Project tags',
      tags: {
        work: 'Work',
        personal: 'Personal',
        academic: 'Academic',
      },
    },
    cards: {
      software: 'Portfolio',
      blog: 'Blog',
      linkedin: 'LinkedIn',
    },
  },
  es: {
    role: 'Ingeniero de Software Front-End · Ingeniero de Producto',
    profileAlt: 'Foto de João Rafael Silva',
    bio: 'Creo productos digitales intuitivos con foco en el desarrollo frontend y la usabilidad.\nMi experiencia en investigación de interacción persona-computadora orienta mi enfoque del desarrollo de productos.',
    working: 'Actualmente soy ingeniero de software sénior en',
    contractor: 'a través de',
    controls: {
      languageSelector: 'Selector de idioma',
      switchLanguage: 'Cambiar a {lang}',
      colorSelector: 'Selector de color de acento',
      useColorTheme: 'Usar este color de acento y aleatorizar la animación de fondo',
      colorNames: { blue: 'Azul', orange: 'Naranja', red: 'Rojo', green: 'Verde' },
      switchColor: 'Usar tema {color}',
      nextBackground: 'Siguiente animación de fondo',
      enableAnimations: 'Activar animaciones',
      disableAnimations: 'Desactivar animaciones',
      switchToDarkTheme: 'Cambiar al tema oscuro',
      switchToLightTheme: 'Cambiar al tema claro',
      openNewTab: 'abre en una nueva pestaña',
    },
    portfolio: {
      back: 'Inicio',
      title: 'Portafolio',
      intro: 'Una selección de proyectos empresariales, personales y académicos en banca, movilidad, salud e investigación de producto.',
      githubText: 'Explora más código y experimentos en mi',
      githubLabel: 'perfil de GitHub',
      disclaimer: 'Los proyectos marcados como Trabajo son propiedad de sus respectivas empresas, con todos los derechos reservados. Colaboré en ellos mientras trabajaba con o para esas empresas.',
      aria: 'Proyectos de software',
      filterAria: 'Filtros de proyectos',
      tagsAria: 'Etiquetas del proyecto',
      tags: {
        work: 'Trabajo',
        personal: 'Personal',
        academic: 'Académico',
      },
    },
    cards: {
      software: 'Portafolio',
      blog: 'Blog',
      linkedin: 'LinkedIn',
    },
  },
  pt: {
    role: 'Engenheiro de Software Front-End · Engenheiro de Produto',
    profileAlt: 'Foto de João Rafael Silva',
    bio: 'Desenvolvo produtos digitais intuitivos com foco em engenharia frontend e usabilidade.\nMinha experiência em pesquisa de interação humano-computador orienta minha abordagem ao desenvolvimento de produtos.',
    working: 'Atualmente atuo como engenheiro de software sênior no',
    contractor: 'por meio da',
    controls: {
      languageSelector: 'Seletor de idioma',
      switchLanguage: 'Mudar para {lang}',
      colorSelector: 'Seletor de cor de destaque',
      useColorTheme: 'Usar esta cor de destaque e sortear a animação de fundo',
      colorNames: { blue: 'Azul', orange: 'Laranja', red: 'Vermelho', green: 'Verde' },
      switchColor: 'Usar tema {color}',
      nextBackground: 'Próxima animação de fundo',
      enableAnimations: 'Ativar animações',
      disableAnimations: 'Desativar animações',
      switchToDarkTheme: 'Mudar para o tema escuro',
      switchToLightTheme: 'Mudar para o tema claro',
      openNewTab: 'abre em uma nova aba',
    },
    portfolio: {
      back: 'Início',
      title: 'Portfólio',
      intro: 'Uma seleção de projetos corporativos, pessoais e acadêmicos nas áreas de banco, mobilidade, saúde e pesquisa de produto.',
      githubText: 'Explore mais código e experimentos no meu',
      githubLabel: 'perfil do GitHub',
      disclaimer: 'Projetos marcados como Trabalho são propriedade das suas respectivas empresas, com todos os direitos reservados. Eu colaborei neles enquanto trabalhava com ou para essas empresas.',
      aria: 'Projetos de software',
      filterAria: 'Filtros de projetos',
      tagsAria: 'Tags do projeto',
      tags: {
        work: 'Trabalho',
        personal: 'Pessoal',
        academic: 'Acadêmico',
      },
    },
    cards: {
      software: 'Portfólio',
      blog: 'Blog',
      linkedin: 'LinkedIn',
    },
  },
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly activeLang = signal<Lang>('en');
  readonly t = computed(() => translations[this.activeLang()]);

  setLang(lang: Lang): void {
    this.activeLang.set(lang);
  }
}
