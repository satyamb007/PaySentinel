import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { LiveSimulator } from '../components/LiveSimulator';
import { SignalPillars } from '../components/SignalPillars';
import { AIDetectionPipeline } from '../components/AIDetectionPipeline';
import { EnterpriseDashboardPreview } from '../components/EnterpriseDashboardPreview';
import { PlatformArchitecture } from '../components/PlatformArchitecture';
import { SDKIntegration } from '../components/SDKIntegration';
import { ComplianceAndPrivacy } from '../components/ComplianceAndPrivacy';
import { RoiCalculator } from '../components/RoiCalculator';
import { FaqSection } from '../components/FaqSection';
import { FinalEnterpriseCTA } from '../components/FinalEnterpriseCTA';
import { DemoModal } from '../components/DemoModal';
import { Footer } from '../components/Footer';
import { ArrowLeft, Shield, Cpu, Zap, Activity } from 'lucide-react';

export const PlatformPage: React.FC = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToSimulator = () => {
    const el = document.getElementById('simulator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20 selection:text-white animate-fade-in">
      {/* Navigation Bar */}
      <Navbar onOpenDemoModal={() => setDemoOpen(true)} />

      {/* Main Platform Flow */}
      <main className="pt-20">
        {/* Back to Hero Banner */}
        <div className="bg-black border-b-2 border-white/20 py-3 px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between text-[10px] gap-2">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO HERO ANIMATION</span>
          </button>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>PAYSENTINEL AI ENGINE v2.4 ONLINE</span>
          </div>
        </div>

        {/* Product Overview Header */}
        <section className="ps-section bg-black text-center relative overflow-hidden">
          <div className="ps-container max-w-4xl mx-auto space-y-6">
            <div className="ps-badge mb-2">
              <Shield className="w-3.5 h-3.5" />
              PRE-AUTHORIZATION FRAUD PREVENTION
            </div>
            
            <h1 className="ps-heading text-base sm:text-2xl lg:text-3xl leading-relaxed tracking-wider drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]">
              REAL-TIME SCAM DEFENSE BEFORE UPI PAYMENT AUTHORIZATION
            </h1>

            <p className="ps-subheading max-w-2xl mx-auto text-xs leading-loose">
              ANALYZING DEVICE BEHAVIOR, ONGOING CALLS, SCREEN SHARING, AND AI VOICE CLONING INDICATORS IN &lt;12MS TO STOP SCAMS BEFORE MONEY LEAVES THE ACCOUNT.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-3xl mx-auto">
              {[
                { label: 'ENGINE LATENCY', val: '< 12ms', icon: Zap },
                { label: 'SCAM CATCH RATE', val: '99.4%', icon: Shield },
                { label: 'VPA ENTITIES', val: '400M+', icon: Cpu },
                { label: 'UPTIME SLA', val: '99.999%', icon: Activity },
              ].map(({ label, val, icon: Icon }) => (
                <div key={label} className="pixel-card pixel-corners p-4 text-center">
                  <Icon className="w-4 h-4 mx-auto mb-2 text-white" />
                  <div className="text-[9px] text-slate-400 font-mono tracking-widest">{label}</div>
                  <div className="text-xs sm:text-sm font-bold font-mono text-white mt-1">{val}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 · Live Pre-Authorization Risk Simulator */}
        <LiveSimulator />

        {/* 02 · 5 Multi-Signal Defense Pillars */}
        <SignalPillars />

        {/* 03 · AI Detection Pipeline */}
        <AIDetectionPipeline />

        {/* 04 · Enterprise Bank Operations Console */}
        <EnterpriseDashboardPreview />

        {/* 05 · Platform Architecture */}
        <PlatformArchitecture />

        {/* 06 · Developer SDK Integration */}
        <SDKIntegration />

        {/* 07 · Security & Compliance */}
        <ComplianceAndPrivacy />

        {/* 08 · Financial ROI Calculator */}
        <RoiCalculator onOpenDemoModal={() => setDemoOpen(true)} />

        {/* 09 · FAQ Section */}
        <FaqSection />

        {/* 10 · Final Enterprise CTA */}
        <FinalEnterpriseCTA
          onOpenDemoModal={() => setDemoOpen(true)}
          onScrollToSimulator={scrollToSimulator}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Demo Request Modal */}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
};

export default PlatformPage;
