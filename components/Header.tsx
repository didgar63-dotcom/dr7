'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'

export default function Header({ currentLang }: { currentLang: string }) {
  const router = useRouter()
  const pathname = usePathname() || '/'
  const basePath = pathname.split('/')[2] ? '/' + pathname.split('/')[2] : ''

  function switchTo(l: string) {
    router.push('/' + l)
  }

  return (
    <header className="hero py-6">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-lg">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#7c3aed"/><text x="12" y="16" textAnchor="middle" fontSize="10" fill="#fff">DD</text></svg>
          </div>
          <div>
            <div className="text-xl font-semibold text-white">Dr. Didgar</div>
            <div className="text-sm text-white/90">Ultra Luxury Research & Projects</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-6 text-white/90">
            <Link href={'/'}>Home</Link>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => switchTo('fa')} className={`lang-switch ${currentLang==='fa' ? 'bg-white text-black' : 'text-white'}`}>فا</button>
            <button onClick={() => switchTo('ar')} className={`lang-switch ${currentLang==='ar' ? 'bg-white text-black' : 'text-white'}`}>ع</button>
            <button onClick={() => switchTo('en')} className={`lang-switch ${currentLang==='en' ? 'bg-white text-black' : 'text-white'}`}>EN</button>
          </div>
        </div>
      </div>
    </header>
  )
}
