import React, { useState } from 'react';
import { X, ShieldCheck, ArrowRight, Building, Mail, User, CheckCircle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', type: 'UPI Payment App' });

  if (!isOpen) return null;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const inputCls = 'w-full bg-black border border-white/40 px-4 py-2.5 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-white';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md font-mono">
      <div className="relative w-full max-w-lg pixel-card pixel-corners bg-black p-6 sm:p-8 shadow-2xl border-2 border-white">
        
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest mb-2">
              <ShieldCheck className="w-4 h-4" />
              SCHEDULE BANK PROOF OF CONCEPT
            </div>

            <h3 className="text-xl font-extrabold text-white mb-2 uppercase tracking-widest">
              GET STARTED WITH PAYSENTINEL
            </h3>

            <p className="text-xs text-slate-300 mb-6 leading-relaxed">
              Test our real-time AI risk engine with your bank's sandbox environment or schedule a live technical walkthrough.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-300 mb-1 tracking-widest uppercase">FULL NAME</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input type="text" required placeholder="e.g. Vikram Sharma" value={form.name} onChange={set('name')} className={`${inputCls} pl-9`} />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-300 mb-1 tracking-widest uppercase">WORK EMAIL</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input type="email" required placeholder="vikram@hdfcbank.com" value={form.email} onChange={set('email')} className={`${inputCls} pl-9`} />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-300 mb-1 tracking-widest uppercase">ORGANIZATION / BANK</label>
                <div className="relative">
                  <Building className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input type="text" required placeholder="e.g. ICICI Bank / PhonePe" value={form.company} onChange={set('company')} className={`${inputCls} pl-9`} />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-300 mb-1 tracking-widest uppercase">ORGANIZATION TYPE</label>
                <select value={form.type} onChange={set('type')} className={inputCls}>
                  <option>UPI Payment App (GPay, PhonePe, Paytm)</option>
                  <option>Commercial / Public Bank (HDFC, SBI, ICICI)</option>
                  <option>Digital Wallet Provider</option>
                  <option>Fintech / Payment Gateway</option>
                </select>
              </div>

              <button type="submit" className="btn-pixel-primary w-full justify-center py-3 mt-4 text-xs">
                SUBMIT DEMO REQUEST <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 border-2 border-white bg-black flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white uppercase tracking-widest">DEMO REQUEST RECEIVED</h3>
            <p className="text-xs text-slate-300 max-w-sm mx-auto">
              Thank you, <strong>{form.name}</strong>. Our enterprise team will reach out to <strong>{form.email}</strong> within 2 hours with API sandbox credentials.
            </p>
            <button onClick={onClose} className="btn-pixel-ghost text-xs py-2 px-4">
              BACK TO PLATFORM
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default DemoModal;
