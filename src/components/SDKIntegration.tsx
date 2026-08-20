import React, { useState } from 'react';
import { Code2, Copy, Check, Terminal, Smartphone, Server } from 'lucide-react';

type Lang = 'android' | 'ios' | 'rn' | 'node';

const tabs: { key: Lang; label: string; icon: React.FC<{className?: string}> }[] = [
  { key: 'android', label: 'ANDROID (KOTLIN)', icon: Smartphone },
  { key: 'ios',     label: 'IOS (SWIFT)',       icon: Smartphone },
  { key: 'rn',      label: 'REACT NATIVE',      icon: Code2 },
  { key: 'node',    label: 'REST API',          icon: Server },
];

const snippets: Record<Lang, string> = {
  android: `// Kotlin - Android UPI App Integration
import com.paysentinel.sdk.PaySentinelEngine

val sentinel = PaySentinelEngine.init(
    context = applicationContext,
    apiKey  = "ps_live_YOUR_API_KEY_HERE",
    env     = Environment.PRODUCTION
)

// Intercept inline BEFORE UPI PIN prompt
val result = sentinel.evaluateTransaction(
    amount   = 45_000.0,
    payeeVpa = "claim_refund_92@ybl",
    signals  = SignalConfig.ALL
)

when (result.verdict) {
    Verdict.APPROVE -> proceedToUpiPin()
    Verdict.VERIFY  -> promptBiometricAuth(result.challenge)
    Verdict.HOLD    -> showScamWarningModal(result.explanation)
}`,
  ios: `// Swift - iOS Banking App SDK
import PaySentinelSDK

let sentinel = PaySentinelEngine(
    apiKey: "ps_live_YOUR_API_KEY_HERE",
    config: .highSecurity
)

sentinel.evaluateRisk(amount: 45_000, targetVPA: "scam@okicici") { verdict in
    switch verdict.decision {
    case .allow:              self.presentUPIScreen()
    case .challenge(let r):   self.triggerSecondaryAuth(r)
    case .block(let report):  self.notifyBankSecurity(report)
    }
}`,
  rn: `// React Native SDK
import { PaySentinel } from '@paysentinel/react-native-sdk';

await PaySentinel.configure({
  apiKey: 'ps_live_YOUR_API_KEY_HERE',
  enableRealTimeSignals: true,
});

const result = await PaySentinel.inspectPayment({
  amount:   45000,
  payeeVpa: 'merchant@upi',
});

if (result.riskScore > 65) {
  PaySentinel.showScamInterventionBanner(result);
}`,
  node: `// Node.js / Core Banking API Gateway
const { PaySentinelClient } = require('@paysentinel/node');
const client = new PaySentinelClient({ apiKey: process.env.PS_API_KEY });

app.post('/api/upi/pre-authorize', async (req, res) => {
  const analysis = await client.analyzeRisk({
    txnId:         req.body.txnId,
    payerVpa:      req.body.payer,
    payeeVpa:      req.body.payee,
    amount:        req.body.amount,
    deviceSignals: req.body.signals,
  });
  res.json({ action: analysis.recommendation, riskScore: analysis.score });
});`,
};

export const SDKIntegration: React.FC = () => {
  const [lang, setLang] = useState<Lang>('android');
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(snippets[lang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="sdk" className="ps-section bg-black font-mono">
      <div className="ps-container">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="ps-badge mb-4">
            <Code2 className="w-3.5 h-3.5" />
            DEVELOPER INTEGRATION
          </div>
          <h2 className="ps-heading mb-4">INTEGRATE IN UNDER 30 MINUTES</h2>
          <p className="ps-subheading">Native SDKs for Android, iOS, React Native, and Banking Core Gateway APIs.</p>
        </div>

        <div className="pixel-card pixel-corners border border-white/20 shadow-2xl">
          <div className="bg-black px-6 py-4 border-b border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
              {tabs.map(({ key, label, icon: Icon }) => (
                <button
                  key={key} onClick={() => setLang(key)}
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold border transition-colors whitespace-nowrap cursor-pointer ${lang === key ? 'bg-white text-black border-white' : 'bg-black text-slate-300 border-white/20 hover:border-white'}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>

            <button onClick={copy} className="flex items-center gap-1.5 px-3 py-1.5 bg-black hover:bg-white/10 text-xs text-white border border-white/40 font-bold cursor-pointer shrink-0">
              {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'COPIED!' : 'COPY CODE'}
            </button>
          </div>

          <div className="p-6 bg-black font-mono text-xs sm:text-sm text-white overflow-x-auto">
            <pre className="leading-relaxed whitespace-pre">{snippets[lang]}</pre>
          </div>

          <div className="bg-black p-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-white" />
              <span>SDK BINARY: <strong>&lt; 1.2 MB</strong> (ZERO EXTERNAL DEPENDENCIES)</span>
            </div>
            <a href="#pipeline" className="text-white underline font-bold">READ DOCS &rarr;</a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SDKIntegration;
