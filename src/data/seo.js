import { servicePages } from './servicePages.js'

export const siteUrl = 'https://www.lookcode.com.br'
// GitHub Pages serves directory pages with a trailing slash.
export const canonicalPath = pathname => pathname.replace(/\/+$/, '') + '/'

export const seoPages = {
  '/': {
    title: 'Look Code | Desenvolvimento de Software Sob Medida',
    description: 'Desenvolvimento de sistemas, aplicativos e soluções com IA. Integre pagamentos, logística e telecom com a Look Code. Converse sobre seu projeto.',
  },
  ...Object.fromEntries(servicePages.map(service => [service.path, service.seo])),
  '/privacy-policy/': {
    title: 'Política de Privacidade | Look Code',
    description: 'Saiba como a Look Code trata informações de contato, utiliza dados e atende solicitações sobre privacidade.',
  },
  '/terms-of-service/': {
    title: 'Termos de Uso | Look Code',
    description: 'Conheça os termos de uso do site da Look Code e as informações sobre seus serviços de desenvolvimento de software.',
  },
}
