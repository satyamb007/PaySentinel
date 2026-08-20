import React, { useState } from 'react';
import { Mic, Monitor, PhoneCall, UserCheck, Fingerprint, Activity, Layers, Lock } from 'lucide-react';

const pillars = [
  { id: 'voice', label: 'VOICE CLONE', icon: Mic, tag: 'ACOUSTIC SPECTRAL ANALYSIS', desc: 'Inspects audio spectrum features on-device in real time to detect synthetic voice cloning during active calls without recording user audio.', metrics: [['SPEED', '<150ms'], ['PRECISION', '99.8%'], ['PRIVACY', 'ZERO AUDIO']] },
  { id: 'screen', label: 'SCREEN GUARD', icon: Monitor, tag: 'APP TELEMETRY GUARD', desc: 'Identifies active AnyDesk, TeamViewer, or QuickSupport screen mirroring apps while user accesses sensitive UPI PIN screens.', metrics: [['DETECTION', 'INSTANT'], ['RECORD GUARD', 'ACTIVE'], ['SHIELD', 'ENFORCED']] },
  { id: 'call', label: 'CALL ANALYTICS', icon: PhoneCall, tag: 'CONTEXTUAL URGENCY', desc: 'Evaluates call metadata (incoming vs outgoing, duration, panic-tap gestures) during high-value payouts to detect social engineering.', metrics: [['CORRELATION', 'REAL-TIME'], ['SPOOF GUARD', 'ENABLED'], ['MISMATCH WARN', 'ACTIVE']] },
  { id: 'bene', label: 'BENEFICIARY GRAPH', icon: UserCheck, tag: 'COLLECTIVE INTELLIGENCE', desc: 'Cross-verifies payee VPAs against NPCI fraud portal updates, account velocity, and multi-bank reported mule account networks.', metrics: [['ENTITIES', '400M+'], ['MULE CATCH', '97.2%'], ['UPDATED', 'HOURLY']] },
  { id: 'bio', label: 'BIOMETRICS', icon: Fingerprint, tag: 'USER STRESS SIGNALS', desc: 'Analyzes touch pressure, typing cadence, phone tremor, and hesitation index to identify victims operating under coercion.', metrics: [['DYNAMICS', '32 SIGNALS'], ['BINDING', 'SIM + IMEI'], ['MALWARE MONITOR', 'ACTIVE']] },
];

export const SignalPillars: React.FC = () => {
  const [active, setActive] = useState(0);
  const p = pillars[active];

  return (
    <section id="signals" className="ps-section bg-black font-mono">
      <div className="ps-container">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="ps-badge mb-4">
            <Layers className="w-3.5 h-3.5" />
            5 DEFENSE PILLARS
          </div>
          <h2 className="ps-heading mb-4">MULTI-SIGNAL THREAT INTELLIGENCE</h2>
          <p className="ps-subheading">Correlating live device behavior, phone calls, and acoustic spectral signals before authorization.</p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar justify-center flex-wrap">
          {pillars.map((pl, idx) => {
            const Icon = pl.icon;
            return (
              <button
                key={pl.id} onClick={() => setActive(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold tracking-widest border transition-all cursor-pointer ${idx === active ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.4)]' : 'bg-black text-slate-300 border-white/20 hover:border-white'}`}
              >
                <Icon className="w-3.5 h-3.5" />
                {pl.label}
              </button>
            );
          })}
        </div>

        <div className="pixel-card pixel-corners p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="ps-badge text-[10px]">{p.tag}</div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-white tracking-widest uppercase">{p.label}</h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{p.desc}</p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {p.metrics.map(([label, val]) => (
                <div key={label} className="p-3 bg-black border border-white/20 text-center">
                  <div className="text-[9px] text-slate-400 font-mono tracking-widest uppercase">{label}</div>
                  <div className="text-sm font-extrabold text-white mt-1">{val}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-black p-6 border border-white/20 flex flex-col gap-6 min-h-[280px]">
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/20 pb-3">
              <span className="flex items-center gap-1.5 text-white">
                <Activity className="w-3.5 h-3.5 animate-pulse" />
                TELEMETRY STREAM
              </span>
              <span>100Hz PROBE</span>
            </div>

            <div className="flex items-end justify-between gap-1 h-28 px-1 flex-1">
              {[40, 65, 30, 85, 95, 20, 45, 90, 100, 75, 50, 85, 60, 30, 95, 40, 70, 85, 90, 100].map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} className="w-full bg-white/80 transition-all duration-300 hover:bg-white" />
              ))}
            </div>

            <div className="p-3 bg-black border border-white/20 flex items-center justify-between text-[10px] text-slate-300">
              <span className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-white" />
                RBI COMPLIANCE VERIFIED
              </span>
              <span className="text-white font-bold">100% OK</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SignalPillars;
