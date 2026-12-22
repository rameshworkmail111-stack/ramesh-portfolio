import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'

const links = [['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Journey', '#journey'], ['Contact', '#contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="nav-wrap"><nav className="nav container">
    <a className="brand" href="#home" aria-label="Go to home"><span className="brand-mark">VR</span><span>valle<span className="muted">.dev</span></span></a>
    <div className="nav-links">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
    <a className="nav-cta" href={`mailto:${profile.email}`}>Let’s talk <ArrowUpRight size={15}/></a>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    {open && <div className="mobile-panel">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}</div>}
  </nav></header>
}
