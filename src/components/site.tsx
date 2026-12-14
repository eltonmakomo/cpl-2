import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import logo from '../assets/cpl-logo.png.asset.json';
import { categories, pages } from '../lib/cpl-content';
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}><div className="nav-wrap"><Link to="/" aria-label="CPL home" className="brand"><img src={logo.url} width="130" height="74" alt="CPL — The Packaging People" /></Link><nav aria-label="Main navigation" className={open ? 'main-nav is-open' : 'main-nav'}><Link to="/" activeOptions={{ exact: true }} onClick={() => setOpen(false)}>Home</Link><Link to="/about" onClick={() => setOpen(false)}>About</Link><Link to="/products" onClick={() => setOpen(false)}>Products</Link><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></nav><Link to="/contact" className="button button-yellow nav-cta">Let’s talk packaging <ArrowUpRight size={17}/></Link>{ready && <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>}</div></header>;
}
export function SiteFooter() {
  return <footer className="site-footer"><div className="container"><div className="footer-top"><div><img className="footer-logo" src={logo.url} width="146" height="82" alt="CPL — The Packaging People"/><p>Zimbabwean expertise.<br/>World-class packaging.</p></div><div><h3>Explore</h3><Link to="/about">About CPL</Link><Link to="/products">Our products</Link><Link to="/$" params={{_splat:'infrastructure'}}>Infrastructure</Link><Link to="/$" params={{_splat:'sustainability'}}>Sustainability</Link><Link to="/$" params={{_splat:'quality-assurance'}}>Quality assurance</Link></div><div><h3>Stay connected</h3><Link to="/$" params={{_splat:'news'}}>News & insights</Link><Link to="/$" params={{_splat:'photo-gallery'}}>Photo gallery</Link><Link to="/$" params={{_splat:'video-gallery'}}>Video gallery</Link><a href="https://www.linkedin.com/in/cpl-zimbabwe-the-packaging-people-aa03bb266/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div><div className="footer-contact"><h3>Let’s talk</h3><a href="mailto:sales@cpl.co.zw"><Mail size={16}/> sales@cpl.co.zw</a><a href="tel:+263242611600"><Phone size={16}/> +263 242 611 600–8</a><p><MapPin size={16}/> 1 Tilbury Road, Willowvale<br/>Harare, Zimbabwe</p></div></div><div className="footer-bottom"><span>© 2026 CPL Packaging. All rights reserved.</span><span>Proudly made in Zimbabwe.</span></div></div></footer>;
}
export function QuoteBanner() { return <section className="quote-banner container"><div><span className="eyebrow">LET’S CREATE SOMETHING GREAT</span><h2>Your product. Our expertise.<br/>Endless possibilities.</h2></div><Link className="button button-dark" to="/contact">Request a quote <ArrowUpRight size={19}/></Link></section>; }
export function ProductCards({limit = 8}: {limit?: number}) {
 return <div className="product-grid">{categories.slice(0,limit).map((c,i) => { const page = pages.find(p=>p.slug === c.slug); return <Link to="/$" params={{_splat:c.slug}} className="product-card" key={c.slug}><div className="product-visual"><span className="card-number">0{i+1}</span>{page?.images[0] && <img src={page.images[0]} alt={`${c.title} packaging made by CPL`} width="400" height="320" loading="lazy"/>}<span className="card-arrow"><ArrowUpRight size={21}/></span></div><h3>{c.title}</h3><p>{c.description}</p></Link>})}</div>;
}
export function TextLink({slug,children}:{slug:string;children:React.ReactNode}) {return <Link to="/$" params={{_splat:slug}} className="text-link">{children}<ArrowRight size={18}/></Link>}
