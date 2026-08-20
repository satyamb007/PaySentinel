import React from 'react';
import { ArrowRight, Play, Lock } from 'lucide-react';

interface Props {
  onOpenDemoModal: () => void;
  onScrollToSimulator: () => void;
}

export const FinalEnterpriseCTA: React.FC<Props> = ({ onOpenDemoModal, onScrollToSimulator }) => (
  <section className="ps-section bg-black font-mono relative overflow-hidden">
    <div className="ps-container relative z-10 text-center space-y-8 max-w-5xl mx-auto">
      
      <div className="ps-badge">
        <Lock className="w-4 h-4" />
        PROTECT USERS BEFORE AUTHORIZATION
      </div>

      <h2 className="ps-heading text-3xl sm:text-5xl lg:text-6xl">
        READY TO STOP UPI FRAUD <br className="hidden sm:inline" />
        BEFORE MONEY LEAVES THE ACCOUNT?
      </h2>

      <p className="ps-subheading max-w-2xl mx-auto">
        Deploy PaySentinel's pre-authorization AI risk engine to protect your banking application in under 30 minutes.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <button onClick={onOpenDemoModal} className="btn-pixel-primary w-full sm:w-auto text-sm py-3.5 px-8">
          REQUEST BANK DEMO <ArrowRight className="w-4 h-4" />
        </button>

        <button onClick={onScrollToSimulator} className="btn-pixel-ghost w-full sm:w-auto text-sm py-3.5 px-8">
          <Play className="w-4 h-4 fill-white" /> TEST SIMULATOR AGAIN
        </button>
      </div>

      <div className="pt-6 text-xs text-slate-400 font-mono tracking-widest flex flex-wrap items-center justify-center gap-6 border-t border-white/10">
        <span>✔ ENTERPRISE SLA GUARANTEED</span>
        <span>✔ 99.999% HIGH AVAILABILITY</span>
        <span>✔ RBI UPI SECURITY COMPLIANT</span>
      </div>

    </div>
  </section>
);

export default FinalEnterpriseCTA;
