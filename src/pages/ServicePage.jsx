import { ArrowDown, ArrowUpRight, FileText, GitBranch, ListChecks, Workflow, Smartphone, CreditCard } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { getContactUrl } from '../data/contact'
import { servicePages } from '../data/servicePages'

const icons = { FileText, GitBranch, ListChecks, Workflow, Smartphone, CreditCard }

export default function ServicePage({ service }) {
  const contact = getContactUrl(service.contactMessage)
  return (
    <div className="bg-surface-950 text-copy-100 font-body [overflow-wrap:anywhere] selection:bg-signal selection:text-ink-950">
      <a href="#main" className="skip-link">Pular para o conteúdo</a>
      <Navbar />
      <main id="main">
        <section className="relative overflow-hidden border-b border-foreground/10 pt-40 pb-20 md:pt-48 md:pb-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,102,255,0.18),transparent_65%)]" />
          <div className="relative max-w-7xl mx-auto px-6 md:px-12">
            <a href="/" className="inline-block text-sm text-copy-700 hover:text-signal mb-12">Look Code / Serviços</a>
            <p className="font-mono text-xs text-signal uppercase tracking-widest mb-6">{service.eyebrow}</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.05] max-w-5xl text-balance">{service.headline}<br /><span className="text-signal">{service.highlight}</span></h1>
            <p className="mt-8 max-w-2xl text-lg md:text-xl text-copy-700 leading-relaxed">{service.introduction}</p>
            <div className="mt-10 flex flex-wrap gap-5 items-center">
              <a href={contact} className="inline-flex items-center gap-3 rounded-full bg-signal px-7 py-4 font-semibold text-ink-950 hover:bg-secondary/90">{service.contactLabel} <ArrowUpRight aria-hidden="true" size={20} /></a>
              <a href="#exemplo" className="inline-flex items-center gap-2 px-2 py-4 text-copy-500 hover:text-signal">Veja uma aplicação <ArrowDown aria-hidden="true" size={18} /></a>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28" aria-labelledby="applications-title">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 mb-12">
            <h2 id="applications-title" className="font-display text-4xl md:text-5xl font-medium tracking-tight">{service.applicationsTitle}</h2>
            <p className="text-copy-700 text-lg leading-relaxed">{service.applicationsDescription}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {service.applications.map(({ icon, title, description }) => {
              const Icon = icons[icon]
              return (
                <article key={title} className="bg-surface-900 border border-foreground/10 rounded-2xl p-7 md:p-9">
                  <Icon aria-hidden="true" className="text-signal mb-6" size={28} strokeWidth={1.5} />
                  <h3 className="font-display text-2xl mb-3">{title}</h3>
                  <p className="text-copy-700 leading-relaxed">{description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section id="exemplo" className="bg-surface-900 border-y border-foreground/10 scroll-mt-28 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <p className="font-mono text-xs text-signal uppercase tracking-widest mb-5">Exemplo de aplicação · cenário ilustrativo</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl text-balance">{service.example.title}</h2>
            <p className="text-copy-700 text-lg leading-relaxed max-w-3xl mt-6">{service.example.description}</p>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {service.example.steps.map((step, index) => (
                <li key={step.title} className="border-t border-signal/40 pt-6">
                  <span className="font-mono text-sm text-signal">0{index + 1}</span>
                  <h3 className="font-display text-2xl mt-4 mb-3">{step.title}</h3>
                  <p className="text-copy-700 leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 border-l-2 border-signal pl-6 max-w-3xl">
              <p className="text-xl md:text-2xl font-display">{service.example.takeaway}</p>
              <p className="text-copy-700 text-sm leading-relaxed mt-4">{service.example.note}</p>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28" aria-labelledby="implementation-title">
          <p className="font-mono text-xs text-signal uppercase tracking-widest mb-5">Do seu processo à solução</p>
          <h2 id="implementation-title" className="font-display text-4xl md:text-5xl tracking-tight max-w-3xl">{service.implementationTitle}</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {service.implementation.map(({ title, description }) => <div key={title}><h3 className="font-display text-2xl mb-4">{title}</h3><p className="text-copy-700 leading-relaxed">{description}</p></div>)}
          </div>
        </section>

        <section className="bg-surface-900 py-20 md:py-28" aria-labelledby="service-faq-title">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <h2 id="service-faq-title" className="font-display text-4xl md:text-5xl tracking-tight mb-10">{service.faqTitle}</h2>
            {service.faqs.map(({ question, answer }) => (
              <details key={question} className="border-b border-foreground/10 py-5">
                <summary className="cursor-pointer text-lg font-medium py-2 pr-4">{question}</summary>
                <p className="text-copy-700 leading-relaxed pt-3 pb-2">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="rounded-3xl border border-signal/25 bg-primary/10 p-8 md:p-14">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight max-w-3xl">{service.closingTitle}</h2>
            <p className="text-copy-700 text-lg mt-6 mb-8 max-w-2xl">{service.closingDescription}</p>
            <a href={contact} className="inline-flex items-center gap-3 rounded-full bg-signal px-7 py-4 font-semibold text-ink-950 hover:bg-secondary/90">Falar com a Look Code <ArrowUpRight aria-hidden="true" size={20} /></a>
          </div>
        </section>
        <nav aria-label="Outros serviços da Look Code" className="max-w-7xl mx-auto px-6 md:px-12 pb-20">
          <h2 className="font-display text-2xl mb-6">Conheça outras soluções.</h2>
          <ul className="grid md:grid-cols-3 gap-4">
            {servicePages.filter(page => page.path !== service.path).map(page => (
              <li key={page.path}><a href={page.path} className="flex items-center justify-between gap-4 h-full rounded-xl border border-foreground/10 p-6 text-copy-500 hover:text-signal hover:border-signal/40">{page.label}<ArrowUpRight aria-hidden="true" size={20} className="shrink-0" /></a></li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
