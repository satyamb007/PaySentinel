import React from 'react';
import { ShieldCheck, Lock, FileCheck, CheckCircle2, Server, EyeOff } from 'lucide-react';

const items = [
  { icon: ShieldCheck, title: 'RBI CYBERSECURITY GUIDELINES', desc: 'Strictly adheres to RBI Framework for Digital Payment Security Controls & UPI advisories.' },
  { icon: FileCheck,   title: 'ISO 27001 & SOC 2 TYPE II',   desc: 'Audited information security management system with continuous vulnerability probes.' },
  { icon: EyeOff,      title: 'ON-DEVICE ZERO PRIVACY EXPOSURE', desc: 'Acoustic spectral & screen probes run in on-device micro WASM models. No voice/screen recordings leave device.' },
  { icon: Server,      title: 'FULL RBI DATA LOCALIZATION',  desc: '100% of encrypted transaction metadata resides in Indian Tier-IV Meity-empanelled datacenters.' },
];

export const ComplianceAndPrivacy: React.FC = () => (
  <section className="ps-section bg-black font-mono">
    <div className="ps-container">
      
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="ps-badge mb-4">
          <Lock className="w-3.5 h-3.5" />
          SECURITY &amp; PRIVACY STANDARDS
        </div>
        <h2 className="ps-heading mb-4">BANK-GRADE COMPLIANCE &amp; ZERO PRIVACY EXPOSURE</h2>
        <p className="ps-subheading">Designed for Tier-1 banks, UPI apps, and regulated financial institutions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="pixel-card pixel-corners p-6 sm:p-8 flex items-start gap-4 border border-white/20">
            <div className="p-3 border border-white/40 bg-black text-white shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 tracking-widest uppercase">
                {title}
                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default ComplianceAndPrivacy;
