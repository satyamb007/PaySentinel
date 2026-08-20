import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Activity, Cpu, Zap, Eye, ChevronRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoModal }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { label: 'SIMULATOR',    href: '#simulator',   icon: Activity },
    { label: 'AI SIGNALS',   href: '#signals',     icon: Cpu },
    { label: 'PIPELINE',     href: '#pipeline',    icon: Zap },
    { label: 'CONSOLE',      href: '#dashboard',   icon: Eye },
    { label: 'ARCHITECTURE', href: '#architecture',icon: null },
    { label: 'FAQ',          href: '#faq',         icon: null },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b-2 border-white/20 font-mono">
        <div className="ps-container h-18 flex items-center justify-between py-4">

          {/* Brand */}
          <button onClick={() => navigate('/')} className="flex items-center gap-3 group text-left cursor-pointer">
            <div className="relative flex items-center justify-center w-9 h-9 border-2 border-white bg-black group-hover:scale-105 transition-transform shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-none">
              <span className="font-extrabold text-lg tracking-widest text-white uppercase group-hover:text-slate-300 transition-colors">
                Pay<span className="text-white underline decoration-white/40">Sentinel</span>
              </span>
              <div className="text-[9px] font-mono text-slate-400 tracking-widest uppercase mt-0.5">PRE-AUTHORIZATION AI</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-mono font-bold tracking-widest">
            {links.map((l) => {
              const Icon = l.icon;
              return (
                <a key={l.href} href={l.href} className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors uppercase">
                  {Icon && <Icon className="w-3.5 h-3.5 text-slate-400" />}
                  {l.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 border border-white/30 bg-black text-[11px] text-white font-mono">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>4.8M+ BLOCKED</span>
            </div>

            <button onClick={onOpenDemoModal} className="btn-pixel-primary text-xs py-2 px-4">
              DEMO <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden p-2 text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col pt-20 bg-black/98 font-mono lg:hidden">
          <nav className="flex flex-col gap-2 px-6 py-6 border-b border-white/20">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="px-4 py-3 text-white hover:bg-white/10 text-sm font-bold tracking-widest uppercase border-b border-white/10">
                {l.label}
              </a>
            ))}
            <button onClick={() => { setMenuOpen(false); onOpenDemoModal(); }} className="btn-pixel-primary w-full justify-center text-sm py-3 mt-4">
              REQUEST DEMO
            </button>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
