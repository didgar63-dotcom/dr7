import React from 'react'

export default function Services({ t }: { t: any }) {
  return (
    <section id="services" className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">{t.servicesTitle}</h2>
        <p className="text-muted"></p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="text-lg font-semibold mb-2">{t.service1}</div>
          <p className="text-sm text-gray-600">Professional thesis and dissertation support across all fields.</p>
        </div>
        <div className="card">
          <div className="text-lg font-semibold mb-2">{t.service2}</div>
          <p className="text-sm text-gray-600">Advanced statistical modelling, ML & data analysis.</p>
        </div>
        <div className="card">
          <div className="text-lg font-semibold mb-2">{t.service3}</div>
          <p className="text-sm text-gray-600">High-quality paper writing and publication support.</p>
        </div>
      </div>
    </section>
  )
}
