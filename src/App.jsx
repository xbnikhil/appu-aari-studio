/**
 * App.jsx — Appu Aari Studio
 * Application root.
 *
 * HashRouter is used so deep links and refreshes keep working on static
 * hosting such as GitHub Pages (the site is served from a sub-folder).
 */

import { HashRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import Shop from './pages/Shop'
import OurStory from './pages/OurStory'
import OurWork from './pages/OurWork'
import TheProcess from './pages/TheProcess'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const announcements = [
  'Complimentary pickup & drop in Pune',
  'Made to order, by hand',
  'New orders by availability',
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <HashRouter>
      <ScrollManager />
      <div className="app">
        <div className="announcement">
          <Marquee items={announcements} speed="marquee--fast" />
        </div>

        <Header onMenuOpen={() => setMenuOpen(true)} />
        <MobileNav isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

        <main className="page-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/the-process" element={<TheProcess />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </HashRouter>
  )
}
