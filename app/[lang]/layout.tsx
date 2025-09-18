import '../../app/globals.css'
import React from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

type ParamsPromise = Promise<{ lang?: string | string[] }>

export default async function LangLayout({ children, params }: { children: React.ReactNode, params: ParamsPromise }) {
  const p = await params
  const rawLang = p?.lang
  const lang = Array.isArray(rawLang) ? rawLang[0] : (rawLang || 'fa')
  const dir = lang === 'en' ? 'ltr' : 'rtl'
  return (
    <html lang={lang} dir={dir}>
      <body className={dir === 'rtl' ? 'rtl' : 'ltr'}>
        <Header currentLang={lang} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
