import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { I18nService, Lang } from '../../services/i18n.service';
import { TiltDirective } from '../../directives/tilt.directive';

interface Project {
  projectName: string;
  link: string;
  imgLink: string;
  description: Record<Lang, string>;
  tags: string[];
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, RouterLink, TiltDirective],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent {
  selectedTag = 'all';

  readonly projects: Project[] = [
    {
      projectName: 'Bank of Montreal - BMO (Internal projects)',
      link: 'https://www.bmo.com',
      imgLink: './../assets/projects/bmo.jpeg',
      description: {
        en: "Internal banking platform built with React to support complex financial and operational workflows at BMO.",
        es: "Plataforma bancaria interna desarrollada con React para procesos financieros y operativos complejos en BMO.",
        pt: "Plataforma bancária interna desenvolvida com React para fluxos financeiros e operacionais complexos no BMO."
      },
      tags: ['Work', 'React', 'TypeScript', 'SPA', 'Monorepo']
    },
    {
      projectName: 'ADP IHCM',
      link: 'https://uk.adp.com/what-we-offer/products/adp-ihcm.aspx',
      imgLink: './../assets/projects/adp.png',
      description: {
        en: "Enterprise HR platform available in 20+ languages. Frontend work focused on modular delivery, reusable components, and product experience improvements.",
        es: "Plataforma empresarial de RR. HH. disponible en más de 20 idiomas. El trabajo frontend se centró en la modularidad, los componentes reutilizables y la experiencia de producto.",
        pt: "Plataforma corporativa de RH disponível em mais de 20 idiomas. O trabalho frontend envolveu entregas modulares, componentes reutilizáveis e melhorias na experiência do produto."
      },
      tags: ['Work', 'MFEs', 'Vanilla JS', 'TypeScript', 'Monorepo']
    },
    {
      projectName: 'Itaú WhatsApp Banking Central (internal project)',
      link: 'https://www.itau.com.br/atendimento-itau/para-voce/whatsapp-itau',
      imgLink: './../assets/projects/itau-wpp.png',
      description: {
        en: "Internal banking messaging platform supporting guided service journeys for an audience of 80M+ potential recipients.",
        es: "Plataforma interna de mensajería bancaria para recorridos de atención guiados, con más de 80 millones de destinatarios potenciales.",
        pt: "Plataforma interna de mensageria bancária para jornadas de atendimento guiadas, com mais de 80 milhões de destinatários potenciais."
      },
      tags: ['Work', 'Angular', 'TypeScript', 'Monorepo']
    },
    {
      projectName: 'Mobi7 Localiza',
      link: 'https://www.mobi7.com.br',
      imgLink: './../assets/projects/mobi7.png',
      description: {
        en: "Fleet telemetry product connecting operational data with workflows for 500K+ connected vehicles and 3K+ enterprise customers.",
        es: "Producto de telemetría de flotas que conecta datos operativos con flujos de trabajo para más de 500 mil vehículos y 3 mil clientes empresariales.",
        pt: "Produto de telemetria de frotas que conecta dados operacionais a fluxos de trabalho para mais de 500 mil veículos e 3 mil clientes corporativos."
      },
      tags: ['Work', 'Angular', 'TypeScript', 'GraphQL']
    },
    {
      projectName: 'Itaú Mobile Banking App',
      link: 'https://www.itau.com.br/app-itau',
      imgLink: './../assets/projects/itau-app.png',
      description: {
        en: "Mobile banking features delivered through hybrid app surfaces for a product with 100M+ downloads.",
        es: "Funciones de banca móvil desarrolladas para una aplicación híbrida con más de 100 millones de descargas.",
        pt: "Funcionalidades de banco mobile desenvolvidas para uma aplicação híbrida com mais de 100 milhões de downloads."
      },
      tags: ['Work', 'Mobile', 'Webview', 'React.js', 'TypeScript', 'Banking']
    },
    {
      projectName: 'Itaú Internet Banking App (Itaú empresas)',
      link: 'https://www.itau.com.br/canais-itau/itau-empresas-internet',
      imgLink: './../assets/projects/itau-pj.png',
      description: {
        en: "Business banking web experience supporting financial workflows for 1.7M+ customers and potential users.",
        es: "Experiencia web de banca empresarial para flujos financieros de más de 1,7 millones de clientes y usuarios potenciales.",
        pt: "Experiência web de banco empresarial para fluxos financeiros de mais de 1,7 milhão de clientes e usuários potenciais."
      },
      tags: ['Work', 'Web', 'Angular', 'TypeScript', 'Java', 'Banking']
    },
    {
      projectName: 'Hospital Nossa Senhora das Neves',
      link: 'https://hnsn.com.br',
      imgLink: './../assets/projects/hnsn.png',
      description: {
        en: "Healthcare website focused on helping patients discover services and access institutional information.",
        es: "Sitio web de salud centrado en facilitar a los pacientes el acceso a servicios e información institucional.",
        pt: "Site de saúde voltado a facilitar aos pacientes a descoberta de serviços e o acesso a informações institucionais."
      },
      tags: ['Work', 'Web', 'SPA', 'Vue.js', 'TypeScript']
    },
     {
      projectName: 'Samsung Sidia (Internal projects)',
      link: 'https://news.samsung.com/br/tag/sidia',
      imgLink: './../assets/projects/sidia.png',
      description: {
        en: "Internal tools and product initiatives for research, operations, and engineering teams, serving 20K+ users.",
        es: "Herramientas internas e iniciativas de producto para equipos de investigación, operaciones e ingeniería, con más de 20 mil usuarios.",
        pt: "Ferramentas internas e iniciativas de produto para equipes de pesquisa, operações e engenharia, com mais de 20 mil usuários."
      },
      tags: ['Work', 'Angular', 'React', 'TypeScript']
    },
    {
      projectName: 'Usability Prioritization System (Academic project)',
      link: 'https://sol.sbc.org.br/index.php/ihc/article/view/27563',
      imgLink: './../assets/projects/paper.png',
      description: {
        en: "Academic project exploring how structured usability criteria can support evaluation decisions.",
        es: "Proyecto académico que explora cómo los criterios estructurados de usabilidad pueden orientar decisiones de evaluación.",
        pt: "Projeto acadêmico que explora como critérios estruturados de usabilidade podem apoiar decisões de avaliação."
      },
      tags: ['Personal', 'Academic', 'Angular', 'TypeScript', 'Firebase', 'Scientific Article']
    },
    {
      projectName: 'Coding Bits (Personal blog)',
      link: 'https://codingbits.space',
      imgLink: './../assets/projects/blog.png',
      description: {
        en: "Personal blog covering software engineering, frontend architecture, and product development.",
        es: "Blog personal sobre ingeniería de software, arquitectura frontend y desarrollo de productos.",
        pt: "Blog pessoal sobre engenharia de software, arquitetura frontend e desenvolvimento de produtos."
      },
      tags: ['Personal', 'React', 'Next.js', 'TypeScript']
    }, 
    {
      projectName: 'Autism Guide Crowdsourcing Platform (Personal project)',
      link: 'https://autismguide-crowd.web.app',
      imgLink: './../assets/projects/ag.png',
      description: {
        en: "Collaborative platform for collecting and organizing autism-related accessibility guidelines.",
        es: "Plataforma colaborativa para recopilar y organizar pautas de accesibilidad relacionadas con el autismo.",
        pt: "Plataforma colaborativa para coletar e organizar diretrizes de acessibilidade relacionadas ao autismo."
      },
      tags: ['Personal', 'Angular', 'TypeScript', 'Firebase']
    }
  ];

  constructor(public i18n: I18nService) {}

  get filterTags(): string[] {
    return ['Work', 'Personal'];
  }

  get filteredProjects(): Project[] {
    if (this.selectedTag === 'all') return this.projects;

    return this.projects.filter(project =>
      project.tags.some(tag => this.normalizeTag(tag) === this.selectedTag)
    );
  }

  projectDescription(project: Project): string {
    return project.description[this.i18n.activeLang()];
  }

  selectTag(tag: string): void {
    const normalizedTag = this.normalizeTag(tag);
    this.selectedTag = this.selectedTag === normalizedTag ? 'all' : normalizedTag;
  }

  isTagSelected(tag: string): boolean {
    return this.selectedTag === this.normalizeTag(tag);
  }

  displayTag(tag: string): string {
    const normalizedTag = this.normalizeTag(tag);
    const portfolioTags = this.i18n.t().portfolio.tags;

    if (normalizedTag === 'work') return portfolioTags.work;
    if (normalizedTag === 'personal') return portfolioTags.personal;
    if (normalizedTag === 'academic') return portfolioTags.academic;
    return tag;
  }

  private normalizeTag(tag: string): string {
    return tag.trim().toLowerCase();
  }
}
