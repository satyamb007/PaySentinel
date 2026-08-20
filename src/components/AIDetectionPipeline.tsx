import React, { useState } from 'react';
import { Smartphone, Cpu, ShieldAlert, CheckCircle, Shield, AlertTriangle } from 'lucide-react';

const steps = [
  { num: '01', title: 'UPI INTERCEPT HOOK', sub: 'PRE-AUTHORIZATION TRIGGER', icon: Smartphone, desc: 'Intercepts transaction payload inline BEFORE the UPI PIN prompt screen is shown.', detail: 'Hook latency <1.5ms. Captures VPA, amount, timestamp, and device session token.' },
  { num: '02', title: '42 REAL-TIME PROBES', sub: 'CONTEXTUAL THREAT ANALYSIS', icon: Cpu, desc: 'On-device probes analyze screen sharing, call state, voice clone spectrum, and tremor.', detail: 'Zero privacy compromise. Mathematical risk vectors computed locally.' },
  { num: '03', title: 'NEURAL SHAP SCORER', sub: 'EXPLAINABLE AI ENGINE', icon: AlertTriangle, desc: 'ML models weigh signals to compute unified Risk Score (0-100) within 8.4 milliseconds.', detail: 'Produces audit-ready explainability rationale for RBI compliance reporting.' },
  { num: '04', title: 'SMART INTERVENTION', sub: 'VERDICT ENFORCEMENT', icon: ShieldAlert, desc: 'Enforces verdict: seamless PIN pass, biometric prompt, or immediate payment freeze.', detail: 'Blocks 99.4% of social engineering scams with 100% pass rate for legitimate payments.' },
];

export const AIDetectionPipeline: React.FC = () => {
  const [active, setActive] = useState(0);
  const s = steps[active];
  const SIcon = s.icon;

  return (
    <section id="pipeline" className="ps-section bg-black font-mono">
      <div className="ps-container">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="ps-badge mb-4">
            <Shield className="w-3.5 h-3.5" />
            INLINE DEFENSE PIPELINE
          </div>
          <h2 className="ps-heading mb-4">REAL-TIME EXECUTION FLOW</h2>
          <p className="ps-subheading">From payment trigger to smart intervention verdict in &lt;12ms.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const sel = idx === active;
            return (
              <div
                key={step.num} onClick={() => setActive(idx)}
                className={`cursor-pointer pixel-card pixel-corners p-6 border transition-all ${sel ? 'border-white shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-[1.02]' : 'border-white/20 hover:border-white/60'}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-extrabold text-white">{step.num}</span>
                  <div className="p-2 border border-white/40 bg-black"><Icon className="w-5 h-5 text-white" /></div>
                </div>
                <div className="text-[10px] text-slate-400 font-mono mb-1">{step.sub}</div>
                <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-white font-bold">
              <CheckCircle className="w-4 h-4" />
              INLINE LATENCY SLA: &lt; 12ms GUARANTEED
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
              <SIcon className="w-5 h-5 text-white" />
              <h4 className="text-base font-extrabold text-white tracking-widest">{s.title}</h4>
            </div>
            <p className="text-xs text-slate-300">{s.detail}</p>
          </div>

          <div className="flex gap-2 shrink-0">
            {steps.map((_, i) => (
              <button
                key={i} onClick={() => setActive(i)}
                className={`w-8 h-8 font-mono text-xs font-bold border transition-colors cursor-pointer ${active === i ? 'bg-white text-black border-white' : 'bg-black text-slate-300 border-white/20 hover:border-white'}`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AIDetectionPipeline;
