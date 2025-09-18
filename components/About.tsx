import React from 'react'

export default function About({ t }: { t: any }) {
  return (
    <section id="about" className="py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="card">
          <h3 className="text-2xl font-bold mb-3">{t.aboutTitle}</h3>
          <p className="text-gray-700">{t.aboutText}</p>
        </div>
        <div className="placeholder-img" style={{height: '240px'}}>
          <div>
            <div style={{fontWeight:700}}>{t.placeholderTeam}</div>
            <div style={{fontSize:13, color:'#9ca3af'}}>Place your team image at <code>public/images/team.jpg</code></div>
          </div>
        </div>
      </div>
    </section>
  )
}
