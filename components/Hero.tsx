import React from 'react'

export default function Hero({ t, lang }: { t: any, lang: string }) {
  return (
    <section className="hero rounded-2xl p-12 mb-8">
      <div className="container flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.heroTitle}</h1>
          <p className="text-lg mb-6">{t.heroSubtitle}</p>
          <div className="flex gap-4">
            <a className="btn-primary" href="#contact">{t.startProject}</a>
            <a className="btn-primary bg-white text-black" href="#contact">{t.contactUs}</a>
          </div>
        </div>
        <div className="flex-1">
          <div className="placeholder-img" style={{height: '320px'}}>
            <div className="text-center">
              <div style={{fontWeight:700, marginBottom:8}}>{t.placeholderHero}</div>
              <div style={{fontSize:13, color:'#9ca3af'}}>Place your hero image at <code>public/images/hero.jpg</code></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
