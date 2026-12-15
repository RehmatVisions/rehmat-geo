'use client';

import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';

const links=[
  ['ChatGPT Ads','/chatgpt-ads'],
  ['Business Hub','/business-hub'],
  ['Services','/services'],
  ['Portfolio','/portfolio'],
  ['Industries','/industries'],
  ['Insights','/insights'],
  ['About','/about']
];

export default function SiteHeader(){
  const pathname=usePathname();
  const [isScrolled,setIsScrolled]=useState(false);
  const [isMobileMenuOpen,setIsMobileMenuOpen]=useState(false);
  const headerRef=useRef(null);
  const mobileMenuRef=useRef(null);
  const mobileMenuButtonRef=useRef(null);

  useEffect(()=>{
    const update=()=>setIsScrolled(window.scrollY>12);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[pathname]);

  useEffect(()=>{
    if(!isMobileMenuOpen)return;
    const key=e=>{if(e.key==='Escape'){setIsMobileMenuOpen(false);mobileMenuButtonRef.current?.focus();}};
    const pointer=e=>{if(!mobileMenuRef.current?.contains(e.target))setIsMobileMenuOpen(false);};
    document.addEventListener('keydown',key);
    document.addEventListener('pointerdown',pointer);
    return ()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',pointer);};
  },[isMobileMenuOpen]);

  const close=()=>setIsMobileMenuOpen(false);
  const active=href=>pathname===href||pathname.startsWith(href+'/');
  return <header ref={headerRef} className={`site-header new-site-header${isScrolled?' site-header-scrolled':''}`}>
    <div className="site-header-inner">
      <Link href="/" className="vezelai-brand" aria-label="VezelAI home"><img src="/assets/vezelai-logo.svg" alt="VezelAI — ChatGPT Ads, Business Hub and AI Business Solutions" width="620" height="132" style={{display:"block",width:"clamp(178px, 19vw, 240px)",height:"auto",maxHeight:"48px",objectFit:"contain"}} /></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">{links.map(([name,href])=><Link key={href} href={href} aria-current={active(href)?'page':undefined}>{name}</Link>)}</nav>
      <a className="button button-orange header-cta" href="https://www.fiverr.com/s/lr33KBb" target="_blank" rel="noopener noreferrer">ChatGPT Ads on Fiverr ↗</a>
      <div className="mobile-nav" ref={mobileMenuRef}>
        <button ref={mobileMenuButtonRef} className="mobile-menu-toggle" type="button" aria-label={isMobileMenuOpen?'Close navigation menu':'Open navigation menu'} aria-expanded={isMobileMenuOpen} aria-controls="mobile-site-navigation" onClick={()=>setIsMobileMenuOpen(v=>!v)}><span className="menu-icon" aria-hidden="true"><span></span><span></span></span></button>
        <nav id="mobile-site-navigation" className={`mobile-menu${isMobileMenuOpen?' mobile-menu-open':''}`} aria-label="Mobile navigation" aria-hidden={!isMobileMenuOpen} inert={!isMobileMenuOpen}>
          {links.map(([name,href])=><Link key={href} href={href} onClick={close}>{name}</Link>)}
          <a className="button button-orange" href="https://www.fiverr.com/s/lr33KBb" target="_blank" rel="noopener noreferrer" onClick={close}>ChatGPT Ads on Fiverr ↗</a>
        </nav>
      </div>
    </div>
  </header>;
}