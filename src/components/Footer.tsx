import React from 'react';
import { Shield, Lock } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="bg-black border-t-2 border-white/20 font-mono text-slate-400 py-16">
    <div className="ps-container space-y-12">
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-white bg-black flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-extrabold text-lg text-white tracking-widest uppercase">
              Pay<span className="text-white underline decoration-white/40">Sentinel</span>
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Next-generation AI-powered fraud prevention platform protecting UPI payment apps and banking infrastructure from social engineering, screen sharing, and voice cloning scams in real time before authorization.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-400 tracking-widest uppercase">
            <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-white" /> ISO 27001</span>
            <span>•</span>
            <span>SOC 2 TYPE II</span>
            <span>•</span>
            <span>NPCI COMPLIANT</span>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div className="font-bold text-white uppercase tracking-widest text-[11px]">PLATFORM</div>
          <ul className="space-y-2">
            {[
              ['#simulator', 'RISK SANDBOX'],
              ['#signals',   'VOICE CLONE GUARD'],
              ['#signals',   'SCREEN SHARE SHIELD'],
              ['#pipeline',  'INLINE PIPELINE'],
              ['#dashboard', 'OPS CONSOLE'],
            ].map(([href, label]) => (
              <li key={label}><a href={href} className="hover:text-white transition-colors">{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-xs">
          <div className="font-bold text-white uppercase tracking-widest text-[11px]">DEVELOPERS</div>
          <ul className="space-y-2">
            {[
              ['#sdk',          'KOTLIN SDK'],
              ['#sdk',          'SWIFT SDK'],
              ['#sdk',          'REACT NATIVE'],
              ['#architecture', 'ARCHITECTURE'],
              ['#calculator',   'ROI CALCULATOR'],
            ].map(([href, label]) => (
              <li key={label}><a href={href} className="hover:text-white transition-colors">{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-xs">
          <div className="font-bold text-white uppercase tracking-widest text-[11px]">TARGET</div>
          <ul className="space-y-2 text-slate-400">
            {['COMMERCIAL BANKS', 'UPI PAYMENT APPS', 'DIGITAL WALLETS', 'FINTECHS', 'REGULATORS'].map(l => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>

      </div>

      <div className="border-t border-white/20 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
        <div>
          © 2026 PaySentinel. AI-Powered UPI Fraud Prevention Platform.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
          <a href="#" className="hover:text-white transition-colors">SECURITY WHITEPAPER</a>
          <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
        </div>
      </div>

    </div>
  </footer>
);

export default Footer;
