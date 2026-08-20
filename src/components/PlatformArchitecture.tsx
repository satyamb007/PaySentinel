import React from 'react';
import { Server, Cpu, Database, Zap } from 'lucide-react';

const cards = [
  { icon: Cpu, title: 'EDGE SDK LAYER', body: 'Lightweight Android (Kotlin) & iOS (Swift) SDKs (<1.2 MB). Collects local device telemetry, screen sharing, and voice clone signals on-device.', note: '⚡ ZERO AUDIO/SCREEN RECORDING' },
  { icon: Zap, title: 'PRE-ROUTING RISK SWITCH', body: 'Ultra-fast Rust microservice in multi-region bank datacenters (Mumbai, Hyderabad). Evaluates 42 risk vectors inline in <12ms.', note: '⚡ <12ms GUARANTEED LATENCY' },
  { icon: Database, title: 'VPA TRUST & MULE GRAPH', body: 'Distributed graph database indexing 400M+ UPI VPA entities, mule velocity, first-time payees, and hourly NPCI portal updates.', note: '⚡ REAL-TIME MULTI-BANK GRAPH' },
];

export const PlatformArchitecture: React.FC = () => (
  <section id="architecture" className="ps-section bg-black font-mono">
    <div className="ps-container">
      
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="ps-badge mb-4">
          <Server className="w-3.5 h-3.5" />
          SYSTEM ARCHITECTURE
        </div>
        <h2 className="ps-heading mb-4">BUILT FOR HIGH-THROUGHPUT UPI CORE</h2>
        <p className="ps-subheading">Modular cloud-native microservices handling 100,000+ peak TPS with zero impact on banking switch SLAs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {cards.map(({ icon: Icon, title, body, note }) => (
          <div key={title} className="pixel-card pixel-corners p-6 sm:p-8 space-y-4">
            <div className="w-10 h-10 border border-white/40 bg-black text-white flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white tracking-widest uppercase">{title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{body}</p>
            <div className="text-[10px] text-white pt-2 border-t border-white/20 font-bold">{note}</div>
          </div>
        ))}
      </div>

      <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/40 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <div className="text-[10px] text-slate-400">HIGH AVAILABILITY STANDARDS</div>
          <div className="text-base sm:text-lg font-extrabold text-white">ACTIVE-ACTIVE MULTI-REGION BANK DEPLOYMENT</div>
          <div className="text-xs text-slate-300">Hybrid on-premise installation inside bank core datacenters for full RBI data localization.</div>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <span className="px-3 py-1.5 border border-white/40 bg-black text-xs font-bold text-white">99.999% UPTIME SLA</span>
          <span className="px-3 py-1.5 border border-white/40 bg-black text-xs font-bold text-white">ISO 27001 CERTIFIED</span>
        </div>
      </div>

    </div>
  </section>
);

export default PlatformArchitecture;
