import React from 'react';
import { Eye, ShieldAlert, AlertOctagon, TrendingUp, Search, Download } from 'lucide-react';

const alerts = [
  { id: 'ALRT-8921', time: '12s ago', app: 'GPay / HDFC Bank',   amount: '₹85,000',   risk: 94, threat: 'Voice Clone + Screen Share',   action: 'PAYMENT HELD' },
  { id: 'ALRT-8920', time: '45s ago', app: 'PhonePe / ICICI',    amount: '₹22,500',   risk: 68, threat: 'Active Call + New Mule VPA',   action: 'BIOMETRIC VERIFY' },
  { id: 'ALRT-8919', time: '1m ago',  app: 'Paytm / SBI',        amount: '₹1,50,000', risk: 98, threat: 'Digital Arrest Scam Vector',  action: 'BANK ALERT SENT' },
  { id: 'ALRT-8918', time: '2m ago',  app: 'CRED / Axis Bank',   amount: '₹12,000',   risk: 22, threat: 'Normal Transaction Profile',   action: 'APPROVED' },
];

export const EnterpriseDashboardPreview: React.FC = () => (
  <section id="dashboard" className="ps-section bg-black font-mono">
    <div className="ps-container">
      
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="ps-badge mb-4">
          <Eye className="w-3.5 h-3.5" />
          FRAUD OPERATIONS CONSOLE
        </div>
        <h2 className="ps-heading mb-4">CENTRALIZED BANK COMMAND CONSOLE</h2>
        <p className="ps-subheading">Monitor real-time scam velocity across concurrent UPI transactions with deep explainable AI audit trails.</p>
      </div>

      <div className="pixel-card pixel-corners border border-white/20 shadow-2xl">
        <div className="bg-black px-6 py-4 border-b border-white/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            <span className="font-bold text-white text-sm tracking-widest">PAYSENTINEL OPS CONSOLE</span>
            <span className="hidden sm:inline text-xs text-slate-400">| MUMBAI-DC-01</span>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
              <input
                type="text" placeholder="SEARCH VPA / TXN..."
                className="bg-black border border-white/30 text-xs text-white pl-8 pr-3 py-2 focus:outline-none focus:border-white w-full md:w-48"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-black hover:bg-white/10 text-white border border-white/40 text-xs font-bold cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              EXPORT AUDIT LOG
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-b border-white/20">
          {[
            { label: "TODAY'S PROTECTED VOLUME", val: '₹142.8 Cr', Icon: TrendingUp },
            { label: "SCAMS INTERCEPTED",        val: '1,482 PAYMENTS', Icon: ShieldAlert },
            { label: "AVG ENGINE LATENCY",       val: '9.8 ms', Icon: Eye },
            { label: "TOP SCAM VECTOR",          val: 'APK SCREEN SHARE', Icon: AlertOctagon },
          ].map(({ label, val, Icon }) => (
            <div key={label} className="p-4 bg-black border border-white/20">
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                <span>{label}</span>
                <Icon className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="text-base sm:text-lg font-extrabold text-white">{val}</div>
            </div>
          ))}
        </div>

        <div className="p-6">
          <h4 className="text-xs font-bold text-white tracking-widest flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            LIVE TRANSACTION INTERCEPTION FEED (PRE-AUTHORIZATION)
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-white/20 text-[10px] text-slate-400 uppercase">
                  <th className="py-2.5 px-4">ALERT ID</th>
                  <th className="py-2.5 px-4">TIME</th>
                  <th className="py-2.5 px-4">UPI APP / BANK</th>
                  <th className="py-2.5 px-4">AMOUNT</th>
                  <th className="py-2.5 px-4">RISK</th>
                  <th className="py-2.5 px-4">THREAT VECTOR</th>
                  <th className="py-2.5 px-4">VERDICT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {alerts.map((a) => (
                  <tr key={a.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-bold text-white">{a.id}</td>
                    <td className="py-3 px-4 text-slate-400">{a.time}</td>
                    <td className="py-3 px-4 text-slate-200">{a.app}</td>
                    <td className="py-3 px-4 font-bold text-white">{a.amount}</td>
                    <td className="py-3 px-4 font-bold text-white">{a.risk}/100</td>
                    <td className="py-3 px-4 text-slate-300">{a.threat}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 border border-white/40 bg-black text-[10px] font-bold text-white">
                        {a.action}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  </section>
);

export default EnterpriseDashboardPreview;
