import React from 'react'
import fa from '../../locales/fa.json'
import en from '../../locales/en.json'
import ar from '../../locales/ar.json'
import Hero from '../../components/Hero'
import Services from '../../components/Services'
import About from '../../components/About'
import ContactForm from '../../components/ContactFormClient'

const locales: any = { fa, en, ar }

type ParamsPromise = Promise<{ lang?: string | string[] }>

export default async function Page({ params }: { params: ParamsPromise }) {
  const p = await params
  const rawLang = p?.lang
  const lang = Array.isArray(rawLang) ? rawLang[0] : (rawLang || 'fa')
  const t = locales[lang] || locales['fa']

  return (
    <div className="container mx-auto py-12">
      <Hero t={t} lang={lang} />
      <Services t={t} />
      <About t={t} />
      <ContactForm t={t} lang={lang} />
    </div>
  )
}
