import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'HOW DOES PAYSENTINEL ANALYZE TRANSACTIONS BEFORE MONEY LEAVES THE ACCOUNT?', a: 'PaySentinel integrates via a lightweight native SDK inside the UPI app. When a user initiates a payment, PaySentinel inspects contextual signals — ongoing calls, active screen sharing, AI voice cloning spectrum, device tremor — inline in <12ms BEFORE displaying the UPI PIN prompt screen.' },
  { q: 'DOES PAYSENTINEL RECORD CALLS OR CAPTURE SCREEN CONTENTS?', a: 'No. PaySentinel operates on a strict zero-privacy-exposure architecture. Voice cloning detection and screen sharing probes run locally on-device using micro ML models. Only mathematical signal risk vectors are computed.' },
  { q: 'WILL PAYSENTINEL ADD FRICTION FOR LEGITIMATE PAYMENTS?', a: 'No. Over 99% of legitimate transactions pass with zero added friction (<12ms latency). Smart interventions only trigger when multiple severe threat vectors converge simultaneously.' },
  { q: 'HOW FAST CAN A BANK OR UPI APP INTEGRATE PAYSENTINEL?', a: 'PaySentinel offers native SDKs for Android (Kotlin), iOS (Swift), React Native, and REST API gateways for core banking switches. Integration takes under 30 minutes with zero breaking changes.' },
  { q: 'IS PAYSENTINEL COMPLIANT WITH NPCI AND RBI GUIDELINES?', a: 'Yes. PaySentinel is fully compliant with RBI Digital Payment Security Guidelines, ISO 27001, and SOC2 Type II standards. All encrypted metadata resides within Indian Tier-IV datacenters.' },
];

export const FaqSection: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="ps-section bg-black font-mono">
      <div className="ps-container max-w-4xl">
        
        <div className="text-center mb-16">
          <div className="ps-badge mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="ps-heading mb-4">GOT QUESTIONS? WE HAVE ANSWERS.</h2>
          <p className="ps-subheading">Everything you need to know about PaySentinel AI pre-authorization fraud prevention.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = open === idx;
            return (
              <div key={idx} className="pixel-card border border-white/20">
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-white text-xs sm:text-sm tracking-widest uppercase hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-white' : 'text-slate-400'}`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FaqSection;
