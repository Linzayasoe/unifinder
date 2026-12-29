import React,{useState,useEffect} from 'react';
import Logo  from './assets/logo.png';

function Navigation(){

  const link = [
      {label:"Home",href:"/"},
      {label:"Universities",href:"/universities"},
      {label:"Programs",href:"/program"},
      {label:"About",href:"/about"},
  ];
  const [open,setOpen] = useState(false);
  const path = window.location.pathname;
  const isActive = (href) => path === href;

  return (
    <header className="bg-[#D6E8FF]/80 w-full glass fixed top-0 left-0 z-50">
       <div className="flex items-center justify-between px-7 py-4">
            <div className="flex items-center gap-3 md:gap-4">
              <img className="w-16 h-16" src={Logo} alt="logo image" />
              <p className="text-4xl font-bold text-primary-dark font-sans">UniFinder</p>
            </div>

            <nav className="hidden glass py-3 px-12 items-center gap-12 font-sans rounded-full lg:flex">
              {link.map((l) => 
                <a
                    key={l.href}
                    href={l.href} 
                    aria-current={isActive(l.href) ? "page" : undefined}                
                    className={`font-semibold transition-colors duration-300 hover:text-primary-dark ${
                     isActive(l.href) ? "text-primary-dark" : "text-slate-600"
                    }`}
                  >
                    {l.label}
                  </a>
              )}
            </nav>

            <div className="flex gap-3  md:gap-7">
              <button type="button" className="hidden px-7 py-2 border-gray-200 border border-transparent bg-background rounded-full shadow-lg cursor-pointer hover:border-black transition-all duration-300 hover:scale-105 md:flex">Login</button>
              <button type="button" className="hidden px-7 py-2 bg-primary text-surface rounded-full shadow-lg cursor-pointer duration-300 transition-all hover:scale-105 md:flex">Signup</button>

              {/* Hamburger Menu */}
              <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close" : "Open"} aria-expanded={open} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/60 text-primary-dark lg:hidden cursor-pointer" >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                  </svg>
              </button>
            </div>
        </div>


      {/* Drop Down List */}
      <div className={`overflow-hidden transition-all duration-300 md:hidden ${open ? "max-h-96 border-t border-white/60" : "max-h-0"}`}>
        <nav className="flex flex-col gap-1 px-7 py-4 font-sans">
          {link.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-3 text-lg font-semibold ${
                isActive(l.href) ? "bg-white/60 text-primary-dark" : "text-slate-700 hover:bg-gray-400/60"
              }`}
            >
              {l.label}
            </a>
          ))}
          <button type="button" className="mt-3 rounded-full border border-gray-300 bg-background px-5 py-2.5 shadow cursor-pointer hover:border-black">
            Login
          </button>
        </nav>
      </div>
    </header>
  );
}
export default Navigation;