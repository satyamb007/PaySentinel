import React, { useState } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';

interface Props {
  onOpenDemoModal: () => void;
}

export const RoiCalculator: React.FC<Props> = ({ onOpenDemoModal }) => {
  const [monthly, setMonthly]     = useState(5_000_000);
  const [avgTxn, setAvgTxn]       = useState(1_200);
  const [fraudRate, setFraudRate] = useState(0.04);

  const fraudLoss = (monthly * 12 * avgTxn * fraudRate) / 100;
  const saved     = fraudLoss * 0.94;

  return (
    <section id="calculator" className="ps-section bg-black font-mono">
      <div className="ps-container">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="ps-badge mb-4">
            <Calculator className="w-3.5 h-3.5" />
            FINANCIAL IMPACT CALCULATOR
          </div>
          <h2 className="ps-heading mb-4">ESTIMATE FRAUD SAVINGS FOR YOUR APP</h2>
          <p className="ps-subheading">Calculate annual savings by stopping social engineering scams before authorization.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          <div className="lg:col-span-7 pixel-card pixel-corners p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                <span className="text-white">MONTHLY UPI TRANSACTION VOLUME</span>
                <span className="bg-white/10 text-white px-2.5 py-1 border border-white/40 font-mono">{(monthly / 1e6).toFixed(1)}M TXNS/MO</span>
              </div>
              <input
                type="range" min="500000" max="50000000" step="500000"
                value={monthly} onChange={(e) => setMonthly(+e.target.value)}
                className="w-full accent-white bg-slate-800 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                <span className="text-white">AVERAGE TICKET SIZE</span>
                <span className="bg-white/10 text-white px-2.5 py-1 border border-white/40 font-mono">₹{avgTxn.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range" min="200" max="10000" step="100"
                value={avgTxn} onChange={(e) => setAvgTxn(+e.target.value)}
                className="w-full accent-white bg-slate-800 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                <span className="text-white">INDUSTRY FRAUD EXPOSURE</span>
                <span className="bg-white/10 text-white px-2.5 py-1 border border-white/40 font-mono">{fraudRate}%</span>
              </div>
              <input
                type="range" min="0.01" max="0.2" step="0.01"
                value={fraudRate} onChange={(e) => setFraudRate(+e.target.value)}
                className="w-full accent-white bg-slate-800 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-5 pixel-card pixel-corners p-8 border-2 border-white space-y-6 text-center shadow-2xl">
            <div className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">ESTIMATED ANNUAL SAVINGS</div>
            
            <div className="text-3xl sm:text-5xl font-extrabold font-mono text-white tracking-widest">
              ₹{(saved / 10_000_000).toFixed(2)} Cr
              <span className="text-[10px] text-slate-400 block font-mono font-normal mt-1 uppercase">SAVED FROM SCAMS</span>
            </div>

            <div className="p-4 bg-black border border-white/20 text-left space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>BASELINE ANNUAL FRAUD LOSS:</span>
                <strong className="text-white">₹{(fraudLoss / 10_000_000).toFixed(2)} Cr</strong>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>PAYSENTINEL CATCH RATE:</span>
                <strong className="text-white">99.4% INTERCEPTION</strong>
              </div>
            </div>

            <button onClick={onOpenDemoModal} className="btn-pixel-primary w-full justify-center py-3.5">
              GET BANK REPORT <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default RoiCalculator;
