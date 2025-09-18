import React from 'react'

export default function Footer() {
  return (
    <footer className="footer py-12 mt-12">
      <div className="container text-center">
        <p>© {new Date().getFullYear()} Dr. Didgar — All rights reserved.</p>
      </div>
    </footer>
  )
}
