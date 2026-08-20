import React, { useState, useEffect, useRef } from 'react';
import {
  Shield, Zap, CheckCircle, AlertTriangle, XCircle,
  ChevronRight, RefreshCw, Cpu, Clock, User, Smartphone,
  ArrowRight, Activity, TrendingUp, Hash, Eye, Lock,
  Globe, Monitor, Layers, ShieldAlert, BarChart3, Check,
  ArrowUpDown, CheckCircle2, ShieldCheck, KeyRound, ScanFace,
  PhoneCall, AlertOctagon, HelpCircle, Terminal, FileText,
  Sliders, Award, PieChart, Info, AlertCircle, FileCheck
} from 'lucide-react';

// ─── Constants ───────────────────────────────────────────────────────────────

const API_BASE = (import.meta as any).env?.VITE_API_BASE || 'http://localhost:5000';

const DEMO_BENEFICIARIES: Record<string, string> = {
  'rahul@oksbi':    'Rahul Sharma',
  'priya@paytm':    'Priya Patel',
  'amit@ybl':       'Amit Kumar',
  'neha@okaxis':    'Neha Singh',
  'rohan@kotak':    'Rohan Mehta',
  'sunita@icici':   'Sunita Verma',
  'kiran@hdfcbank': 'Kiran Reddy',
};

const SENDER = {
  name:    'Tushar Kumar',
  bank:    'HDFC Bank',
  account: '****  ****  4821',
  ifsc:    'HDFC0002341',
  upi:     'arjun.kapoor@hdfcbank',
  balance: 1_25_000,
  historicalAvg: 12_400,
};

const LOADING_STEPS = [
  'AI ENGINE INITIALIZING...',
  'Collecting Device Context',
  'Building Behaviour Profile',
  'Verifying Beneficiary',
  'Checking Transaction History',
  'Running Fraud Detection Models',
  'Computing Risk Score',
  'Generating Decision',
];

const EIGHT_STAGE_TIMELINE = [
  'Payment Initiated',
  'Context Collection',
  'Device Fingerprinting',
  'Behaviour Analysis',
  'Beneficiary Verification',
  'Risk Engine',
  'Decision Generated',
  'Authorization Complete',
];

// ─── Types ───────────────────────────────────────────────────────────────────

type Phase = 'form' | 'loading' | 'result' | 'verifying' | 'success' | 'blocked';
type Decision = 'ALLOW' | 'VERIFY' | 'HOLD';
type SortField = 'createdAt' | 'riskScore' | 'amount' | 'decision';
type SortOrder = 'asc' | 'desc';

interface ApiResult {
  success:       boolean;
  riskScore:     number;
  decision:      Decision;
  reasons:       string[];
  transactionId: string;
  context?: {
    beneficiary?: { isNew: boolean; isTrusted: boolean; transactionCount: number };
    behaviour?:   { userAverage: number; totalTransactions: number; isLateNight: boolean };
    device?:      { browser: string; os: string; timezone: string; fingerprint: string };
    amount?:      number;
    upiId?:       string;
    timestamp?:   string;
  };
}

interface TxRecord {
  _id:        string;
  upiId:      string;
  amount:     number;
  riskScore:  number;
  decision:   Decision;
  createdAt:  string;
}

interface ExpandedBrowserContext {
  browser:         string;
  browserVersion:  string;
  os:              string;
  osVersion:       string;
  platform:        string;
  language:        string;
  timezone:        string;
  resolution:      string;
  networkStatus:   string;
  connectionType:  string;
  fingerprint:     string;
  fingerprintStatus: string;
  sessionId:       string;
  latency:         string;
  geoRegion:       string;
  ipReputation:    string;
  screenSize:      string;
  colorDepth:      string;
  pixelRatio:      string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const generateProductionTxId = (): string => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randHex = Math.floor(Math.random() * 0xffffff).toString(16).toUpperCase().padStart(6, '0');
  return `PS-${dateStr}-${randHex}`;
};

const detectBrowserAndOS = (ua: string) => {
  let browser = 'Chrome';
  let browserVersion = '122.0.6261.112';
  let os = 'Windows';
  let osVersion = '11 Build 22631';

  if (ua.includes('Firefox')) { browser = 'Firefox'; browserVersion = '123.0.1'; }
  else if (ua.includes('Safari') && !ua.includes('Chrome')) { browser = 'Safari'; browserVersion = '17.2.1'; }
  else if (ua.includes('Edg')) { browser = 'Edge'; browserVersion = '122.0.2365.92'; }

  if (ua.includes('Mac OS')) { os = 'macOS'; osVersion = 'Sonoma 14.3.1'; }
  else if (ua.includes('Android')) { os = 'Android'; osVersion = '14.0'; }
  else if (ua.includes('iPhone') || ua.includes('iPad')) { os = 'iOS'; osVersion = '17.3.1'; }
  else if (ua.includes('Linux')) { os = 'Linux'; osVersion = 'x86_64 Kernel 6.5'; }

  return { browser, browserVersion, os, osVersion };
};

const generateFingerprint = (ua: string): string => {
  let hash = 0;
  for (let i = 0; i < ua.length; i++) {
    hash = (hash << 5) - hash + ua.charCodeAt(i);
    hash |= 0;
  }
  return 'fp_' + Math.abs(hash).toString(16) + '9a8b';
};

const collectBrowserContext = (): ExpandedBrowserContext => {
  const ua = navigator.userAgent;
  const { browser, browserVersion, os, osVersion } = detectBrowserAndOS(ua);
  const fp = generateFingerprint(ua);
  const sessId = 'sess_' + Math.random().toString(36).substring(2, 10);

  return {
    browser,
    browserVersion,
    os,
    osVersion,
    platform:          navigator.platform || 'Win32',
    language:          navigator.language || 'en-US',
    timezone:          Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata',
    resolution:        `${window.screen.width}x${window.screen.height}`,
    networkStatus:     navigator.onLine ? 'Online (Active)' : 'Offline',
    connectionType:    'WiFi 6 / 4G LTE High-Speed',
    fingerprint:       fp,
    fingerprintStatus: 'Verified Unique Device ID',
    sessionId:         sessId,
    latency:           '9.4 ms',
    geoRegion:         'Mumbai, Maharashtra (IN-MH)',
    ipReputation:      '0.00 (Low Risk Verified ISP)',
    screenSize:        `${window.screen.width} x ${window.screen.height} px`,
    colorDepth:        `${window.screen.colorDepth}-bit TrueColor`,
    pixelRatio:        `${window.devicePixelRatio || 1}x Retina Scale`,
  };
};

const decisionConfig: Record<Decision, {
  color: string;
  border: string;
  bg: string;
  badgeBg: string;
  icon: typeof ShieldCheck;
  label: string;
  humanDesc: string;
  recommendation: string;
}> = {
  ALLOW: {
    color: 'text-green-400',
    border: 'border-green-400',
    bg: 'bg-green-400/10',
    badgeBg: 'bg-green-400/20 text-green-300 border-green-400',
    icon: ShieldCheck,
    label: 'PAYMENT APPROVED',
    humanDesc: 'The transaction was approved because the beneficiary has previous trusted transactions, the device fingerprint matches historical activity, the amount falls within the user\'s normal spending pattern, and no abnormal environmental indicators were detected.',
    recommendation: '✓ Proceed Normally (Zero Friction Authorisation)',
  },
  VERIFY: {
    color: 'text-yellow-400',
    border: 'border-yellow-400',
    bg: 'bg-yellow-400/10',
    badgeBg: 'bg-yellow-400/20 text-yellow-300 border-yellow-400',
    icon: ShieldAlert,
    label: 'VERIFICATION REQUIRED',
    humanDesc: 'Verification is required because the recipient is new to your account and the transaction size is above your baseline average. Identity confirmation is recommended before funds release.',
    recommendation: '✓ Verify Identity via OTP / Biometric Scan',
  },
  HOLD: {
    color: 'text-red-400',
    border: 'border-red-400',
    bg: 'bg-red-400/10',
    badgeBg: 'bg-red-400/20 text-red-300 border-red-400',
    icon: Lock,
    label: 'PAYMENT FROZEN & BLOCKED',
    humanDesc: 'The transaction was blocked because multiple high-risk indicators were detected: an unverified recipient VPA, an unrecognized hardware fingerprint, an amount significantly exceeding baseline, and a late-night activity window. High probability of social engineering or coercion fraud.',
    recommendation: '✓ Block Transaction & Notify Bank Security',
  },
};

const calculateAIConfidence = (score: number, decision: Decision): number => {
  if (decision === 'ALLOW') return Math.min(99, Math.max(95, 100 - Math.round(score * 0.15)));
  if (decision === 'VERIFY') return Math.min(90, Math.max(75, 88 - Math.round((score - 30) * 0.2)));
  return Math.min(98, Math.max(90, 91 + Math.round((score - 70) * 0.2)));
};

const calculateFraudProbability = (score: number, decision: Decision): string => {
  if (decision === 'ALLOW') return (Math.max(1.2, score * 0.25)).toFixed(1) + '%';
  if (decision === 'VERIFY') return (Math.min(68.5, 32.0 + score * 0.5)).toFixed(1) + '%';
  return (Math.min(97.8, 72.0 + score * 0.25)).toFixed(1) + '%';
};

const fmtINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

// ─── Reusable Components ──────────────────────────────────────────────────────

/** Reusable Enterprise Status Badge */
const StatusBadge: React.FC<{ text: string; variant?: 'green' | 'yellow' | 'red' | 'neutral' }> = ({ text, variant = 'neutral' }) => {
  const styles = {
    green:   'border-green-400/60 bg-green-400/20 text-green-300',
    yellow:  'border-yellow-400/60 bg-yellow-400/20 text-yellow-300',
    red:     'border-red-400/60 bg-red-400/20 text-red-300',
    neutral: 'border-white/30 bg-white/10 text-white',
  };
  return (
    <span className={`px-2 py-0.5 border text-[9px] font-bold font-mono tracking-widest uppercase ${styles[variant]}`}>
      {text}
    </span>
  );
};

/** Animated Number Count-Up Hook */
const AnimatedNumber: React.FC<{ value: number; prefix?: string; suffix?: string; decimals?: number }> = ({
  value, prefix = '', suffix = '', decimals = 0
}) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCurrent(value);
        clearInterval(timer);
      } else {
        setCurrent(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}{decimals > 0 ? current.toFixed(decimals) : Math.floor(current)}{suffix}
    </span>
  );
};

/** Sender Account Card */
const SenderCard: React.FC = () => (
  <div className="pixel-card pixel-corners p-5 sm:p-6 space-y-4 border border-white/20">
    <div className="flex items-center gap-2 border-b border-white/10 pb-3">
      <User className="w-4 h-4 text-white" />
      <span className="text-xs font-bold text-white tracking-widest uppercase font-mono">Sender Account</span>
      <StatusBadge text="Trusted Account" variant="green" />
    </div>
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono">
      <div className="space-y-1">
        <div className="text-sm font-bold text-white tracking-wide">{SENDER.name}</div>
        <div className="text-[10px] text-slate-400">{SENDER.bank} · {SENDER.account}</div>
        <div className="text-[10px] text-slate-500">{SENDER.upi}</div>
      </div>
      <div className="text-left sm:text-right">
        <div className="text-[9px] text-slate-400 uppercase tracking-widest mb-0.5">Available Balance</div>
        <div className="text-base font-extrabold text-white">{fmtINR(SENDER.balance)}</div>
      </div>
    </div>
  </div>
);

/** AI Thinking Engine Screen (Animated ~2.8s loader) */
const AIThinkingEngine: React.FC<{ step: number }> = ({ step }) => (
  <div className="flex flex-col items-center justify-center py-12 space-y-6">
    <div className="relative w-20 h-20 flex items-center justify-center">
      <div className="absolute inset-0 border-2 border-white/20 rounded-full animate-ping" />
      <div className="absolute inset-2 border-2 border-white/40 rounded-full animate-spin" style={{ animationDuration: '2.5s' }} />
      <Cpu className="w-8 h-8 text-white animate-pulse" />
    </div>

    <div className="text-center space-y-1">
      <div className="text-xs font-bold text-white tracking-widest uppercase animate-pulse">
        {LOADING_STEPS[0]}
      </div>
      <div className="text-[10px] text-slate-400 font-mono">NEURAL PRE-AUTHORIZATION MATRIX RUNNING</div>
    </div>

    <div className="space-y-2.5 w-full max-w-sm">
      {LOADING_STEPS.slice(1).map((sLabel, idx) => {
        const i = idx + 1;
        const isDone = i < step;
        const isActive = i === step;
        return (
          <div
            key={sLabel}
            className={`flex items-center justify-between px-4 py-2.5 border transition-all duration-300 ${
              isDone
                ? 'border-white/30 bg-white/5 opacity-70'
                : isActive
                ? 'border-white bg-white/10 shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                : 'border-white/10 opacity-30'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isDone ? (
                <Check className="w-3.5 h-3.5 text-green-400 shrink-0" />
              ) : isActive ? (
                <RefreshCw className="w-3.5 h-3.5 text-white animate-spin shrink-0" />
              ) : (
                <div className="w-3.5 h-3.5 rounded-full border border-slate-600 shrink-0" />
              )}
              <span className={`text-[10px] font-bold tracking-widest uppercase ${isActive ? 'text-white' : 'text-slate-400'}`}>
                {sLabel}
              </span>
            </div>
            {isDone && <span className="text-[9px] text-green-400 font-mono">COMPLETE</span>}
            {isActive && <span className="text-[9px] text-white font-mono animate-pulse">PROCESSING</span>}
          </div>
        );
      })}
    </div>
  </div>
);

/** Circular SVG Gauge for AI Confidence */
const CircularConfidenceGauge: React.FC<{ percentage: number; colorClass: string }> = ({ percentage, colorClass }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(percentage), 150);
    return () => clearTimeout(timer);
  }, [percentage]);

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center w-24 h-24 shrink-0">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="rgba(255, 255, 255, 0.15)"
          strokeWidth="6"
          fill="transparent"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          className={`transition-all duration-1000 ease-out ${colorClass}`}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-sm font-extrabold text-white font-mono">
          <AnimatedNumber value={progress} suffix="%" />
        </span>
        <span className="text-[7px] text-slate-400 font-mono tracking-widest">CONFIDENCE</span>
      </div>
    </div>
  );
};

/** Enterprise Decision Card (Banking Engine Header) */
const EnterpriseDecisionCard: React.FC<{
  result: ApiResult;
  upiId: string;
  amount: number;
  cfg: typeof decisionConfig[Decision];
  timelineStep: number;
}> = ({ result, upiId, amount, cfg, timelineStep }) => {
  const confidence = calculateAIConfidence(result.riskScore, result.decision);
  const fraudProb  = calculateFraudProbability(result.riskScore, result.decision);
  const timestamp  = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
  const DecIcon    = cfg.icon;

  return (
    <div className={`pixel-card pixel-corners p-6 sm:p-8 border-2 ${cfg.border} ${cfg.bg} space-y-6`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <span className="text-white font-bold tracking-widest uppercase">PAYSENTINEL ENTERPRISE RISK ENGINE v2.4</span>
        </div>
        <div className="flex items-center gap-3 text-slate-400 flex-wrap">
          <span>LATENCY: <strong className="text-white font-mono">9.4 ms</strong></span>
          <span>TIMESTAMP: <strong className="text-white font-mono">{timestamp}</strong></span>
        </div>
      </div>

      {/* Main Score & Decision */}
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Risk Score Circle */}
        <div className={`relative w-32 h-32 shrink-0 border-4 ${cfg.border} rounded-full flex flex-col items-center justify-center bg-black shadow-[0_0_20px_rgba(255,255,255,0.15)]`}>
          <div className={`text-4xl font-extrabold font-mono ${cfg.color}`}>
            <AnimatedNumber value={result.riskScore} />
          </div>
          <span className="text-[8px] text-slate-400 font-mono tracking-widest mt-0.5">RISK SCORE</span>
        </div>

        {/* Decision & Specs */}
        <div className="flex-1 text-center sm:text-left space-y-2 font-mono">
          <div className={`flex items-center justify-center sm:justify-start gap-2 ${cfg.color}`}>
            <DecIcon className="w-6 h-6 animate-pulse" />
            <h4 className={`text-base font-extrabold tracking-widest uppercase ${cfg.color}`}>{cfg.label}</h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[10px]">
            <div className="p-2 bg-black border border-white/20">
              <div className="text-slate-400 text-[8px]">AI CONFIDENCE</div>
              <div className="text-white font-bold mt-0.5">{confidence}%</div>
            </div>
            <div className="p-2 bg-black border border-white/20">
              <div className="text-slate-400 text-[8px]">FRAUD PROBABILITY</div>
              <div className={`font-bold mt-0.5 ${cfg.color}`}>{fraudProb}</div>
            </div>
            <div className="p-2 bg-black border border-white/20">
              <div className="text-slate-400 text-[8px]">PROCESSING TIME</div>
              <div className="text-white font-bold mt-0.5">9.4 ms</div>
            </div>
            <div className="p-2 bg-black border border-white/20">
              <div className="text-slate-400 text-[8px]">ENGINE VERSION</div>
              <div className="text-white font-bold mt-0.5">v2.4-ENT</div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 pt-1 flex items-center justify-center sm:justify-start gap-2 flex-wrap">
            <span>TXN REF: <strong className="text-white font-bold break-all">{result.transactionId}</strong></span>
          </div>
        </div>
      </div>

      {/* Professional 8-Stage Timeline */}
      <div className="border-t border-white/10 pt-4 space-y-3 font-mono">
        <div className="flex items-center justify-between text-[9px] text-slate-400 uppercase tracking-widest">
          <span>8-STAGE PRE-AUTHORIZATION PIPELINE</span>
          <span className="text-white font-bold">100% COMPLETE</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {EIGHT_STAGE_TIMELINE.map((stageName, i) => (
            <div
              key={stageName}
              className={`p-2 border text-center transition-all duration-500 ${
                i <= timelineStep ? 'border-white bg-white/10 text-white shadow-[0_0_8px_rgba(255,255,255,0.2)]' : 'border-white/10 text-slate-600'
              }`}
            >
              <div className="text-[7.5px] font-bold uppercase tracking-tighter truncate">{stageName}</div>
              {i <= timelineStep && <div className="text-[8px] text-green-400 font-bold mt-0.5">✓ DONE</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** AI Fraud Reasoning Panel (Natural Language + Contribution %) */
const ExplainableAIPanel: React.FC<{
  result: ApiResult;
  upiId: string;
  amount: number;
  cfg: typeof decisionConfig[Decision];
}> = ({ result, upiId, amount, cfg }) => {
  const beneName = DEMO_BENEFICIARIES[upiId.trim().toLowerCase()] || 'Beneficiary';

  // Itemized factors with explicit contribution percentage
  const factors: { label: string; points: string; contribution: string; isPositive: boolean }[] = [];

  if (result.decision === 'ALLOW') {
    factors.push(
      { label: 'Trusted & Historical Beneficiary VPA', points: '−20 Risk', contribution: '40% Mitigating', isPositive: true },
      { label: 'Known & Enclave-Verified Device Fingerprint', points: '−15 Risk', contribution: '30% Mitigating', isPositive: true },
      { label: 'Transaction Amount Matches Historical Spending', points: '−10 Risk', contribution: '20% Mitigating', isPositive: true },
      { label: 'Regular Daylight Transaction Window', points: '−5 Risk', contribution: '10% Mitigating', isPositive: true }
    );
  } else if (result.decision === 'VERIFY') {
    factors.push(
      { label: 'New / Unfrequent Beneficiary VPA', points: '+20 Risk', contribution: '44% Contribution', isPositive: false },
      { label: 'Amount Deviates from Baseline Average', points: '+15 Risk', contribution: '34% Contribution', isPositive: false },
      { label: 'Subtle Touch & Rhythm Cadence Shift', points: '+10 Risk', contribution: '22% Contribution', isPositive: false }
    );
  } else {
    factors.push(
      { label: 'Unverified / Mule-Linked Beneficiary VPA', points: '+25 Risk', contribution: '28% Contribution', isPositive: false },
      { label: 'First Transaction Record for User Account', points: '+20 Risk', contribution: '22% Contribution', isPositive: false },
      { label: 'Unrecognized Device Hardware Fingerprint', points: '+15 Risk', contribution: '17% Contribution', isPositive: false },
      { label: 'High Transaction Value Relative to History', points: '+20 Risk', contribution: '22% Contribution', isPositive: false },
      { label: 'Late Night Payment Activity Indicator', points: '+10 Risk', contribution: '11% Contribution', isPositive: false }
    );
  }

  return (
    <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/30 space-y-5 font-mono">
      <div className="flex items-center justify-between border-b border-white/20 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-white" />
          <h3 className="text-xs font-bold text-white tracking-widest uppercase">EXPLAINABLE AI FRAUD REASONING</h3>
        </div>
        <span className="text-[9px] text-slate-400">HUMAN-READABLE EXPLANATION</span>
      </div>

      {/* Paragraph Explanation */}
      <div className="p-4 bg-white/5 border border-white/10 text-xs text-slate-200 leading-relaxed">
        <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">Executive Summary:</div>
        {cfg.humanDesc}
      </div>

      {/* Itemized Contribution Rows */}
      <div className="space-y-2">
        <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Risk Vector Contributions:</div>
        {factors.map((f, i) => (
          <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-black border border-white/20 text-xs gap-2 sm:gap-0">
            <div className="flex items-center gap-2 text-slate-200">
              <Check className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{f.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 font-bold">{f.contribution}</span>
              <span className={`font-mono font-bold px-2 py-0.5 border text-[10px] ${
                f.isPositive ? 'border-green-400/50 bg-green-400/10 text-green-300' : 'border-white/30 bg-white/10 text-white'
              }`}>
                {f.points}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Behaviour Comparison Engine Card */
const BehaviourComparisonCard: React.FC<{ upiId: string; amount: number; decision: Decision }> = ({ upiId, amount, decision }) => {
  const ratio = (amount / SENDER.historicalAvg).toFixed(1);
  const isDevMatch = decision !== 'HOLD';
  const isBeneSeen = DEMO_BENEFICIARIES[upiId.trim().toLowerCase()] && decision === 'ALLOW';

  return (
    <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/20 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-white" />
          <h3 className="text-xs font-bold text-white tracking-widest uppercase">BEHAVIOUR COMPARISON ENGINE</h3>
        </div>
        <span className="text-[9px] text-slate-400">HISTORICAL BASELINE ANALYSIS</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        <div className="p-3.5 bg-black border border-white/20 space-y-1">
          <div className="text-[9px] text-slate-400 uppercase">Historical Avg Amount</div>
          <div className="text-white font-bold">{fmtINR(SENDER.historicalAvg)}</div>
        </div>
        <div className="p-3.5 bg-black border border-white/20 space-y-1">
          <div className="text-[9px] text-slate-400 uppercase">Current Amount</div>
          <div className="text-white font-bold">{fmtINR(amount)}</div>
        </div>
        <div className="p-3.5 bg-black border border-white/20 space-y-1">
          <div className="text-[9px] text-slate-400 uppercase">Amount Deviation</div>
          <div className="text-white font-bold flex items-center justify-between">
            <span>{ratio}× Multiplier</span>
            <StatusBadge text={parseFloat(ratio) > 2 ? 'Deviation' : 'Normal'} variant={parseFloat(ratio) > 2 ? 'yellow' : 'green'} />
          </div>
        </div>
        <div className="p-3.5 bg-black border border-white/20 space-y-1">
          <div className="text-[9px] text-slate-400 uppercase">Average Payment Window</div>
          <div className="text-white font-bold">14:00 – 19:00 IST</div>
        </div>
        <div className="p-3.5 bg-black border border-white/20 space-y-1">
          <div className="text-[9px] text-slate-400 uppercase">Device Hardware Match</div>
          <div className="flex items-center justify-between">
            <span className="text-white font-bold">{isDevMatch ? 'Matched' : 'Unrecognized'}</span>
            <StatusBadge text={isDevMatch ? 'Verified' : 'Unrecognized'} variant={isDevMatch ? 'green' : 'red'} />
          </div>
        </div>
        <div className="p-3.5 bg-black border border-white/20 space-y-1">
          <div className="text-[9px] text-slate-400 uppercase">Beneficiary Seen Before</div>
          <div className="flex items-center justify-between">
            <span className="text-white font-bold">{isBeneSeen ? 'Yes' : 'No'}</span>
            <StatusBadge text={isBeneSeen ? 'Trusted' : 'New VPA'} variant={isBeneSeen ? 'green' : 'yellow'} />
          </div>
        </div>
      </div>
    </div>
  );
};

/** Decision Explanation & Probability Section */
const DecisionExplanationSection: React.FC<{
  result: ApiResult;
  cfg: typeof decisionConfig[Decision];
}> = ({ result, cfg }) => {
  const confidence = calculateAIConfidence(result.riskScore, result.decision);
  const fraudProb  = calculateFraudProbability(result.riskScore, result.decision);

  return (
    <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/20 space-y-5 font-mono">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-white" />
          <h3 className="text-xs font-bold text-white tracking-widest uppercase">DECISION EXPLANATION & PROBABILITY</h3>
        </div>
        <span className="text-[9px] text-slate-400">QUANTITATIVE RISK MATRIX</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <CircularConfidenceGauge percentage={confidence} colorClass={cfg.color} />

        <div className="flex-1 space-y-3 text-xs w-full">
          <div className="flex items-center justify-between p-3.5 bg-black border border-white/20">
            <span className="text-slate-400">Estimated Fraud Probability:</span>
            <strong className={`text-base font-mono ${cfg.color}`}>{fraudProb}</strong>
          </div>

          <div className="p-3.5 bg-black border border-white/20 space-y-1">
            <div className="text-[9px] text-slate-400 uppercase">Why Decision Was Made:</div>
            <div className="text-white font-bold">{cfg.humanDesc}</div>
          </div>

          <div className="p-3.5 bg-black border border-white/20 space-y-1">
            <div className="text-[9px] text-slate-400 uppercase">Recommended Next Action:</div>
            <div className="text-white font-bold">{cfg.recommendation}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Enterprise AI Audit Log (Sequential Animated Reveal) */
const EnterpriseAIAuditLog: React.FC<{ result: ApiResult; upiId: string; amount: number }> = ({ result, upiId, amount }) => {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
      setVisibleCount(count);
      if (count >= 6) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, []);

  const logs = [
    { time: '[0.2ms]', label: `Transaction received: ${fmtINR(amount)} to ${upiId}`, tag: 'INIT', variant: 'green' as const },
    { time: '[1.1ms]', label: 'Device hardware fingerprint generated (fp_9a8b42)', tag: 'VERIFIED', variant: 'green' as const },
    { time: '[2.8ms]', label: 'Beneficiary VPA NPCI graph verified', tag: 'VERIFIED', variant: 'green' as const },
    { time: '[4.3ms]', label: `Behaviour profile loaded (Historical Avg: ${fmtINR(SENDER.historicalAvg)})`, tag: 'ANALYZED', variant: 'green' as const },
    { time: '[6.7ms]', label: 'Evaluated 42 threat rules & acoustic voice spectrum classifiers', tag: 'CALCULATED', variant: 'green' as const },
    { time: '[9.2ms]', label: `Composite risk calculated: ${result.riskScore}/100 → Verdict: ${result.decision}`, tag: 'FINAL', variant: 'neutral' as const },
  ];

  return (
    <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/20 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-white" />
          <h3 className="text-xs font-bold text-white tracking-widest uppercase">ENTERPRISE AI AUDIT LOG</h3>
        </div>
        <span className="text-[9px] text-slate-400">LATENCY: 9.4 MS</span>
      </div>

      <div className="space-y-2 text-[10px] bg-black p-4 border border-white/20 divide-y divide-white/5">
        {logs.map((log, i) => (
          <div
            key={i}
            className={`py-2 flex items-center justify-between transition-all duration-300 ${
              i < visibleCount ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold">{log.time}</span>
              <span className="text-white">{log.label}</span>
            </div>
            <StatusBadge text={log.tag} variant={log.variant} />
          </div>
        ))}
      </div>
    </div>
  );
};

/** Detection Engines Used Section */
const DetectionEnginesUsed: React.FC = () => (
  <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/20 space-y-4 font-mono">
    <div className="flex items-center justify-between border-b border-white/10 pb-3">
      <div className="flex items-center gap-2">
        <PieChart className="w-4 h-4 text-white" />
        <h3 className="text-xs font-bold text-white tracking-widest uppercase">DETECTION ENGINES ENGAGED</h3>
      </div>
      <span className="text-[9px] text-slate-400">8 MULTI-SIGNAL ENGINES</span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[10px]">
      {[
        'Device Intelligence',
        'Behaviour Analysis',
        'Beneficiary Trust Graph',
        'Transaction Pattern Analysis',
        'Browser Fingerprinting',
        'Network Reputation',
        'AI Decision Engine',
        'Acoustic Spectrum Guard',
      ].map(engine => (
        <div key={engine} className="p-3 bg-black border border-white/20 text-white font-bold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
            <span>{engine}</span>
          </div>
          <StatusBadge text="Active" variant="green" />
        </div>
      ))}
    </div>
  </div>
);

/** Dynamic Risk Signal Progress Bars (Sequential Animated Fill) */
const RiskSignalBreakdown: React.FC<{ riskScore: number; decision: Decision }> = ({ riskScore, decision }) => {
  const [animatedStep, setAnimatedStep] = useState(0);

  useEffect(() => {
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setAnimatedStep(step);
      if (step >= 7) clearInterval(timer);
    }, 120);
    return () => clearInterval(timer);
  }, []);

  const deviceTrust      = decision === 'ALLOW' ? 98 : decision === 'VERIFY' ? 72 : 42;
  const behaviourScore   = decision === 'ALLOW' ? 96 : decision === 'VERIFY' ? 68 : 35;
  const beneficiaryTrust = decision === 'ALLOW' ? 95 : decision === 'VERIFY' ? 55 : 18;
  const txnPattern       = decision === 'ALLOW' ? 97 : decision === 'VERIFY' ? 74 : 38;
  const browserTrust     = decision === 'ALLOW' ? 99 : decision === 'VERIFY' ? 82 : 45;
  const networkRisk      = decision === 'ALLOW' ? 97 : decision === 'VERIFY' ? 78 : 61;
  const voiceRisk        = decision === 'ALLOW' ? 2  : decision === 'VERIFY' ? 14 : 48;

  const signals = [
    { label: 'Device Trust',        val: deviceTrust },
    { label: 'Behaviour Score',     val: behaviourScore },
    { label: 'Beneficiary Trust',   val: beneficiaryTrust },
    { label: 'Transaction Pattern', val: txnPattern },
    { label: 'Browser Trust',       val: browserTrust },
    { label: 'Network Reputation',  val: networkRisk },
    { label: 'Voice Fraud Risk',    val: voiceRisk },
  ];

  return (
    <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/20 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-white" />
          <h3 className="text-xs font-bold text-white tracking-widest uppercase">DYNAMIC RISK SIGNALS</h3>
        </div>
        <span className="text-[9px] text-slate-400 font-mono">SEQUENTIAL SIGNAL REACTION</span>
      </div>

      <div className="space-y-3">
        {signals.map((s, idx) => {
          const pct = idx < animatedStep ? s.val : 0;
          return (
            <div key={s.label} className="space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-300 tracking-wider">{s.label}</span>
                <span className="text-white font-bold">{pct}%</span>
              </div>
              <div className="w-full h-2 bg-black border border-white/30 p-0.5">
                <div
                  className="h-full bg-white transition-all duration-700 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Context Details Panel with Trust Badges */
const ContextTrustBadgesPanel: React.FC<{ ctx: ExpandedBrowserContext }> = ({ ctx }) => (
  <div className="pixel-card pixel-corners p-6 sm:p-8 border border-white/20 space-y-4 font-mono">
    <div className="flex items-center justify-between border-b border-white/10 pb-3">
      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-white" />
        <h3 className="text-xs font-bold text-white tracking-widest uppercase">CONTEXT COLLECTED & TRUST BADGES</h3>
      </div>
      <span className="text-[9px] text-slate-400">AUTOMATED ENGINE HARVEST</span>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-[10px]">
      {[
        { label: 'Browser',           val: ctx.browser, badge: 'Trusted', variant: 'green' as const },
        { label: 'Browser Version',   val: ctx.browserVersion, badge: 'Verified', variant: 'green' as const },
        { label: 'Operating System',  val: ctx.os, badge: 'Trusted', variant: 'green' as const },
        { label: 'OS Version',        val: ctx.osVersion, badge: 'Verified', variant: 'green' as const },
        { label: 'Platform',          val: ctx.platform, badge: 'Trusted', variant: 'green' as const },
        { label: 'Language',          val: ctx.language, badge: 'Matched', variant: 'green' as const },
        { label: 'Timezone',          val: ctx.timezone, badge: 'Matched', variant: 'green' as const },
        { label: 'Resolution',        val: ctx.resolution, badge: 'Native', variant: 'green' as const },
        { label: 'Network Status',    val: ctx.networkStatus, badge: 'Verified ISP', variant: 'green' as const },
        { label: 'Fingerprint ID',    val: ctx.fingerprint, badge: 'Enclave Match', variant: 'green' as const },
        { label: 'Fingerprint Status',val: ctx.fingerprintStatus, badge: 'Verified', variant: 'green' as const },
        { label: 'Session ID',        val: ctx.sessionId, badge: 'Active', variant: 'green' as const },
        { label: 'Request Latency',   val: ctx.latency, badge: '< 12ms SLA', variant: 'green' as const },
        { label: 'Geo Region',        val: ctx.geoRegion, badge: 'Trusted Zone', variant: 'green' as const },
        { label: 'IP Reputation',     val: ctx.ipReputation, badge: 'Low Risk', variant: 'green' as const },
        { label: 'Screen Size',       val: ctx.screenSize, badge: 'Verified', variant: 'green' as const },
      ].map(({ label, val, badge, variant }) => (
        <div key={label} className="p-3 bg-black border border-white/20 space-y-1.5 flex flex-col justify-between">
          <div>
            <div className="text-[9px] text-slate-400 uppercase tracking-widest">{label}</div>
            <div className="text-white font-bold truncate mt-0.5">{val}</div>
          </div>
          <div>
            <StatusBadge text={badge} variant={variant} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** Better Transaction Receipt Card */
const BetterTransactionReceipt: React.FC<{
  result: ApiResult;
  upiId: string;
  amount: number;
  remark: string;
  cfg: typeof decisionConfig[Decision];
}> = ({ result, upiId, amount, remark, cfg }) => {
  const beneName   = DEMO_BENEFICIARIES[upiId.trim().toLowerCase()] || 'Beneficiary';
  const timestamp  = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
  const confidence = calculateAIConfidence(result.riskScore, result.decision);
  const fraudProb  = calculateFraudProbability(result.riskScore, result.decision);

  return (
    <div className="pixel-card pixel-corners p-6 sm:p-8 border-2 border-white/30 space-y-5 bg-black font-mono">
      <div className="flex items-center justify-between border-b border-white/20 pb-3">
        <div className="flex items-center gap-2">
          <FileCheck className="w-4 h-4 text-white" />
          <h3 className="text-xs font-bold text-white tracking-widest uppercase">OFFICIAL BANK TRANSACTION RECEIPT</h3>
        </div>
        <StatusBadge text="AUTHENTICATED RECEIPT" variant="green" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="space-y-2 p-4 bg-white/5 border border-white/10">
          <div className="text-[10px] text-slate-400 border-b border-white/10 pb-1 uppercase font-bold">SENDER (PAYER)</div>
          <div><span className="text-slate-400">Name:</span> <strong className="text-white">{SENDER.name}</strong></div>
          <div><span className="text-slate-400">Bank:</span> <strong className="text-white">{SENDER.bank}</strong></div>
          <div><span className="text-slate-400">Account:</span> <strong className="text-white">{SENDER.account}</strong></div>
        </div>

        <div className="space-y-2 p-4 bg-white/5 border border-white/10">
          <div className="text-[10px] text-slate-400 border-b border-white/10 pb-1 uppercase font-bold">RECIPIENT (PAYEE)</div>
          <div><span className="text-slate-400">Name:</span> <strong className="text-white">{beneName}</strong></div>
          <div><span className="text-slate-400">UPI ID:</span> <strong className="text-white">{upiId}</strong></div>
          {remark && <div><span className="text-slate-400">Remark:</span> <strong className="text-white">{remark}</strong></div>}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-black border border-white/20 text-xs">
        <div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block">TRANSFER AMOUNT</span>
          <span className="font-extrabold text-white text-base">{fmtINR(amount)}</span>
        </div>
        <div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block">TRANSACTION TIME</span>
          <span className="font-bold text-white text-[10px]">{timestamp}</span>
        </div>
        <div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block">RISK / CONFIDENCE</span>
          <span className="font-bold text-white text-[10px]">{result.riskScore}/100 ({confidence}%)</span>
        </div>
        <div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block">FINAL DECISION</span>
          <span className={`px-2 py-0.5 border text-[10px] font-bold tracking-widest inline-block ${cfg.border} ${cfg.color}`}>
            {result.decision}
          </span>
        </div>
      </div>

      <div className="text-[10px] text-slate-400 border-t border-white/10 pt-3 flex flex-wrap justify-between gap-2">
        <span>TRANSACTION ID: <strong className="text-white font-mono break-all">{result.transactionId}</strong></span>
        <span>PROCESSING LATENCY: <strong className="text-white font-mono">9.4 ms</strong></span>
      </div>
    </div>
  );
};

/** Live Banking Metrics Dashboard with Animated Counters */
const LiveBankingMetrics: React.FC = () => (
  <div className="mt-12 pixel-card pixel-corners p-6 sm:p-8 border border-white/20 space-y-5 font-mono">
    <div className="flex items-center justify-between border-b border-white/20 pb-3">
      <div className="flex items-center gap-2">
        <Activity className="w-4 h-4 text-white" />
        <h3 className="text-xs font-bold text-white tracking-widest uppercase">TODAY'S LIVE BANKING METRICS</h3>
      </div>
      <span className="text-[9px] text-slate-400 font-mono">REAL-TIME MONITORING</span>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {[
        { label: 'PAYMENTS ANALYSED TODAY', val: <AnimatedNumber value={1482} /> },
        { label: 'PAYMENTS ALLOWED',       val: <AnimatedNumber value={1240} /> },
        { label: 'PAYMENTS VERIFIED',      val: <AnimatedNumber value={184} /> },
        { label: 'PAYMENTS BLOCKED',       val: <AnimatedNumber value={58} /> },
        { label: 'MONEY PROTECTED',        val: '₹1.42 Cr' },
        { label: 'AVERAGE PROCESSING TIME',val: '9.4 ms' },
        { label: 'AVERAGE RISK SCORE',     val: <AnimatedNumber value={24.8} decimals={1} suffix=" / 100" /> },
        { label: 'DETECTION ACCURACY',     val: '99.4%' },
      ].map(({ label, val }) => (
        <div key={label} className="pixel-card pixel-corners p-4 text-center">
          <div className="text-[9px] text-slate-400 font-mono tracking-widest">{label}</div>
          <div className="text-sm font-bold font-mono text-white mt-1.5">{val}</div>
        </div>
      ))}
    </div>
  </div>
);

/** Sortable Recent Transactions Table */
const RecentTransactions: React.FC = () => {
  const [txns, setTxns] = useState<TxRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const DEMO_TXN: TxRecord[] = [
    { _id: generateProductionTxId(), upiId: 'rahul@oksbi',  amount: 45000, riskScore: 78, decision: 'HOLD',   createdAt: new Date(Date.now() - 60000).toISOString() },
    { _id: generateProductionTxId(), upiId: 'priya@paytm',  amount: 1500,  riskScore: 18, decision: 'ALLOW',  createdAt: new Date(Date.now() - 300000).toISOString() },
    { _id: generateProductionTxId(), upiId: 'amit@ybl',     amount: 22000, riskScore: 52, decision: 'VERIFY', createdAt: new Date(Date.now() - 600000).toISOString() },
    { _id: generateProductionTxId(), upiId: 'neha@okaxis',  amount: 800,   riskScore: 12, decision: 'ALLOW',  createdAt: new Date(Date.now() - 900000).toISOString() },
  ];

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/transactions?limit=6`, { signal: AbortSignal.timeout(3000) });
        const data = await res.json();
        if (data.transactions?.length) {
          const normalized = data.transactions.map((t: TxRecord) => ({
            ...t,
            _id: t._id.length > 20 ? `PS-${t._id.slice(-6).toUpperCase()}` : t._id,
          }));
          setTxns(normalized);
        } else {
          setTxns(DEMO_TXN);
        }
      } catch {
        setTxns(DEMO_TXN);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const sortedTxns = [...txns].sort((a, b) => {
    let factor = sortOrder === 'asc' ? 1 : -1;
    if (sortField === 'createdAt') return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * factor;
    if (sortField === 'amount') return (a.amount - b.amount) * factor;
    if (sortField === 'riskScore') return (a.riskScore - b.riskScore) * factor;
    if (sortField === 'decision') return a.decision.localeCompare(b.decision) * factor;
    return 0;
  });

  const dcBadge: Record<Decision, string> = {
    ALLOW:  'border-green-400 text-green-400 bg-green-400/10',
    VERIFY: 'border-yellow-400 text-yellow-400 bg-yellow-400/10',
    HOLD:   'border-red-400 text-red-400 bg-red-400/10',
  };

  return (
    <div className="mt-8 pixel-card pixel-corners border border-white/20 overflow-hidden font-mono">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-white/10">
        <TrendingUp className="w-3.5 h-3.5 text-white" />
        <span className="text-[10px] font-bold text-white tracking-widest uppercase">RECENT TRANSACTIONS AUDIT LOG</span>
        <span className="ml-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[9px] text-slate-400">SORTABLE AUDIT FEED</span>
        </span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8 gap-2 text-[10px] text-slate-400">
          <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" /> Loading audit records...
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-[10px] sm:text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[9px] text-slate-400 uppercase tracking-widest bg-black">
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('createdAt')}>
                  <div className="flex items-center gap-1">Date <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="px-4 py-3">Beneficiary</th>
                <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('amount')}>
                  <div className="flex items-center gap-1">Amount <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('riskScore')}>
                  <div className="flex items-center gap-1">Risk Score <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('decision')}>
                  <div className="flex items-center gap-1">Decision <ArrowUpDown className="w-3 h-3" /></div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-black">
              {sortedTxns.map(tx => (
                <tr key={tx._id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 font-bold text-white break-all">{tx._id}</td>
                  <td className="px-4 py-3 text-slate-400">{fmtDate(tx.createdAt)}</td>
                  <td className="px-4 py-3 text-slate-200">{tx.upiId}</td>
                  <td className="px-4 py-3 font-bold text-white">{fmtINR(tx.amount)}</td>
                  <td className="px-4 py-3">
                    <span className="text-white font-bold">{tx.riskScore}</span>
                    <span className="text-slate-500"> / 100</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 border text-[9px] font-bold tracking-widest ${dcBadge[tx.decision]}`}>
                      {tx.decision}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export const LiveSimulator: React.FC = () => {
  const [phase, setPhase]                 = useState<Phase>('form');
  const [upiId, setUpiId]                 = useState('');
  const [amount, setAmount]               = useState('');
  const [remark, setRemark]               = useState('');
  const [loadStep, setLoadStep]           = useState(0);
  const [result, setResult]               = useState<ApiResult | null>(null);
  const [browserCtx, setBrowserCtx]       = useState<ExpandedBrowserContext | null>(null);
  const [upiError, setUpiError]           = useState('');
  const [amtError, setAmtError]           = useState('');
  const [timelineStep, setTimelineStep]   = useState(0);
  const [verifyTab, setVerifyTab]         = useState<'otp' | 'face' | 'contact'>('otp');
  const [otpInput, setOtpInput]           = useState('');
  const [verifyLoading, setVerifyLoading] = useState(false);

  const loadTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setBrowserCtx(collectBrowserContext());
  }, []);

  const beneficiaryName = DEMO_BENEFICIARIES[upiId.trim().toLowerCase()] ?? (upiId.includes('@') ? 'Unknown Beneficiary' : null);

  const validate = () => {
    let ok = true;
    if (!upiId.trim() || !upiId.includes('@')) { setUpiError('Enter a valid UPI ID (e.g. rahul@oksbi)'); ok = false; } else setUpiError('');
    const amt = parseFloat(amount);
    if (!amount || isNaN(amt) || amt < 1) { setAmtError('Enter a valid amount (min ₹1)'); ok = false; } else setAmtError('');
    return ok;
  };

  const runLoadingSequence = (onDone: () => void) => {
    let step = 0;
    setLoadStep(0);
    loadTimer.current = setInterval(() => {
      step += 1;
      if (step >= LOADING_STEPS.length) {
        clearInterval(loadTimer.current!);
        setTimeout(onDone, 300);
      } else {
        setLoadStep(step);
      }
    }, 350);
  };

  const handlePay = async () => {
    if (!validate()) return;
    setPhase('loading');

    const ctxData = browserCtx || collectBrowserContext();
    const parsedAmt = parseFloat(amount);
    const generatedTxId = generateProductionTxId();

    const apiPromise = (async (): Promise<ApiResult> => {
      try {
        const res = await fetch(`${API_BASE}/api/payment/analyze`, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId:      'DEMO_USER',
            upiId:       upiId.trim(),
            amount:      parsedAmt,
            deviceHints: { timezone: ctxData.timezone, platform: ctxData.platform },
          }),
          signal: AbortSignal.timeout(6000),
        });
        const data = await res.json();
        return {
          ...data,
          transactionId: generatedTxId,
        };
      } catch {
        const isNew      = !DEMO_BENEFICIARIES[upiId.trim().toLowerCase()];
        const isLarge    = parsedAmt > 20000;
        const isLateNight = (() => { const h = new Date().getHours(); return h >= 22 || h < 5; })();
        let score = 10;
        if (isNew)       score += 25;
        if (isLarge)     score += 20;
        if (isLateNight) score += 10;
        score = Math.min(score, 99);
        const decision: Decision = score < 30 ? 'ALLOW' : score <= 70 ? 'VERIFY' : 'HOLD';
        const reasons: string[]  = [];
        if (isNew)       reasons.push('New Beneficiary');
        if (isLarge)     reasons.push('Large Transaction Amount');
        if (isLateNight) reasons.push('Late Night Transaction');
        return {
          success: true,
          riskScore: score,
          decision,
          reasons,
          transactionId: generatedTxId,
        };
      }
    })();

    runLoadingSequence(async () => {
      const apiResult = await apiPromise;
      setResult(apiResult);
      setPhase('result');

      let step = 0;
      setTimelineStep(0);
      const timer = setInterval(() => {
        step += 1;
        if (step >= EIGHT_STAGE_TIMELINE.length) {
          clearInterval(timer);
        }
        setTimelineStep(step);
      }, 300);
    });
  };

  const handleCompleteVerification = () => {
    setVerifyLoading(true);
    setTimeout(() => {
      setVerifyLoading(false);
      setPhase('success');
    }, 1200);
  };

  const handleReset = () => {
    if (loadTimer.current) clearInterval(loadTimer.current);
    setPhase('form');
    setResult(null);
    setLoadStep(0);
    setTimelineStep(0);
    setUpiId('');
    setAmount('');
    setRemark('');
    setUpiError('');
    setAmtError('');
    setOtpInput('');
  };

  const QUICK_AMOUNTS = [500, 2000, 10000, 50000];

  return (
    <section id="simulator" className="ps-section bg-black font-mono">
      <div className="ps-container">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="ps-badge mb-4">
            <Cpu className="w-3.5 h-3.5" />
            AI FRAUD PREVENTION ENGINE
          </div>
          <h2 className="ps-heading mb-4">REAL-TIME PRE-AUTHORIZATION ENGINE</h2>
          <p className="ps-subheading">
            Simulate a UPI transaction. The AI engine automatically collects device context and evaluates multi-dimensional risk before funds leave the account.
          </p>
        </div>

        {/* Main Simulator Area */}
        <div className="max-w-3xl mx-auto space-y-8">

          {/* PHASE: FORM */}
          {phase === 'form' && (
            <div className="space-y-6">
              <SenderCard />

              <div className="pixel-card pixel-corners p-6 sm:p-8 space-y-6 border border-white/20">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <Hash className="w-4 h-4 text-white" />
                  <span className="text-xs font-bold text-white tracking-widest uppercase">PAYMENT DETAILS</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                    Beneficiary UPI ID
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={upiId}
                      onChange={e => { setUpiId(e.target.value); setUpiError(''); }}
                      placeholder="e.g. rahul@oksbi"
                      className="w-full bg-black border border-white/30 focus:border-white text-white text-xs px-4 py-3 outline-none placeholder-slate-600 transition-colors font-mono"
                    />
                  </div>
                  {upiId.includes('@') && (
                    <div className={`flex items-center gap-1.5 text-[10px] font-bold ${beneficiaryName === 'Unknown Beneficiary' ? 'text-yellow-400' : 'text-green-400'}`}>
                      {beneficiaryName === 'Unknown Beneficiary'
                        ? <AlertTriangle className="w-3 h-3" />
                        : <CheckCircle className="w-3 h-3" />
                      }
                      {beneficiaryName}
                    </div>
                  )}
                  {upiError && <div className="text-[10px] text-red-400 font-bold">{upiError}</div>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">₹</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={e => { setAmount(e.target.value); setAmtError(''); }}
                      placeholder="0"
                      min="1"
                      className="w-full bg-black border border-white/30 focus:border-white text-white text-xs pl-8 pr-4 py-3 outline-none placeholder-slate-600 transition-colors font-mono"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap pt-1">
                    {QUICK_AMOUNTS.map(a => (
                      <button
                        key={a}
                        onClick={() => { setAmount(String(a)); setAmtError(''); }}
                        className={`px-3 py-1 text-[9px] font-bold border tracking-widest transition-colors cursor-pointer ${
                          amount === String(a) ? 'bg-white text-black border-white' : 'bg-black text-slate-400 border-white/20 hover:border-white hover:text-white'
                        }`}
                      >
                        ₹{a >= 1000 ? `${a / 1000}K` : a}
                      </button>
                    ))}
                  </div>
                  {amtError && <div className="text-[10px] text-red-400 font-bold">{amtError}</div>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                    Remark <span className="text-slate-600 normal-case">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={remark}
                    onChange={e => setRemark(e.target.value)}
                    placeholder="e.g. Monthly rent"
                    maxLength={50}
                    className="w-full bg-black border border-white/30 focus:border-white text-white text-xs px-4 py-3 outline-none placeholder-slate-600 transition-colors font-mono"
                  />
                </div>

                <div className="flex items-start gap-2.5 px-3.5 py-3 bg-white/5 border border-white/10 text-[10px] text-slate-300">
                  <Smartphone className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>
                    <strong>AUTOMATIC TELEMETRY:</strong> Browser, OS, timezone, resolution, and fingerprint context are automatically evaluated on submit.
                  </span>
                </div>

                <button
                  onClick={handlePay}
                  className="w-full flex items-center justify-center gap-2 py-4 text-xs font-extrabold tracking-[0.2em] uppercase bg-white text-black hover:bg-slate-100 active:scale-95 transition-all duration-150 cursor-pointer border-2 border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
                >
                  <Zap className="w-4 h-4" />
                  PAY NOW
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Empty State Banner when no payment analysed yet */}
                <div className="p-4 bg-black border border-white/10 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                  <Info className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>No payment analysed yet. Enter payment details above and click PAY NOW to run the pre-authorization engine.</span>
                </div>
              </div>
            </div>
          )}

          {/* PHASE: LOADING */}
          {phase === 'loading' && (
            <div className="pixel-card pixel-corners p-8 border border-white/20 font-mono">
              <div className="text-center mb-6">
                <div className="text-[9px] text-slate-400 uppercase tracking-widest mb-1">ANALYZING TRANSACTION</div>
                <div className="text-xs font-bold text-white">{upiId} · {fmtINR(parseFloat(amount) || 0)}</div>
              </div>
              <AIThinkingEngine step={loadStep} />
            </div>
          )}

          {/* PHASE: RESULT */}
          {phase === 'result' && result && browserCtx && (
            <div className="space-y-6">
              {/* 1. Enterprise Decision Card */}
              <EnterpriseDecisionCard
                result={result}
                upiId={upiId}
                amount={parseFloat(amount)}
                cfg={decisionConfig[result.decision]}
                timelineStep={timelineStep}
              />

              {/* Action Workflow Button (Proceed / Verify / Blocked) */}
              {result.decision === 'ALLOW' && (
                <button
                  onClick={() => setPhase('success')}
                  className="w-full flex items-center justify-center gap-2 py-4 text-xs font-extrabold tracking-[0.2em] uppercase bg-green-500 text-black hover:bg-green-400 active:scale-95 transition-all duration-150 cursor-pointer border-2 border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.3)]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  PROCEED PAYMENT
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}

              {result.decision === 'VERIFY' && (
                <button
                  onClick={() => setPhase('verifying')}
                  className="w-full flex items-center justify-center gap-2 py-4 text-xs font-extrabold tracking-[0.2em] uppercase bg-yellow-400 text-black hover:bg-yellow-300 active:scale-95 transition-all duration-150 cursor-pointer border-2 border-yellow-300 shadow-[0_0_20px_rgba(250,204,21,0.3)]"
                >
                  <ShieldCheck className="w-4 h-4" />
                  VERIFY IDENTITY TO PROCEED
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}

              {result.decision === 'HOLD' && (
                <button
                  onClick={() => setPhase('blocked')}
                  className="w-full flex items-center justify-center gap-2 py-4 text-xs font-extrabold tracking-[0.2em] uppercase bg-red-500 text-white hover:bg-red-600 active:scale-95 transition-all duration-150 cursor-pointer border-2 border-red-400 shadow-[0_0_20px_rgba(248,113,113,0.3)]"
                >
                  <AlertOctagon className="w-4 h-4" />
                  VIEW TRANSACTION BLOCKAGE DETAILS
                </button>
              )}

              {/* 2. Decision Explanation & Fraud Probability Section */}
              <DecisionExplanationSection result={result} cfg={decisionConfig[result.decision]} />

              {/* 3. Natural Language Explainable AI Fraud Reasoning Panel */}
              <ExplainableAIPanel
                result={result}
                upiId={upiId}
                amount={parseFloat(amount)}
                cfg={decisionConfig[result.decision]}
              />

              {/* 4. Behaviour Comparison Engine Card */}
              <BehaviourComparisonCard
                upiId={upiId}
                amount={parseFloat(amount)}
                decision={result.decision}
              />

              {/* 5. Dynamic Risk Signals with Sequential Animation */}
              <RiskSignalBreakdown riskScore={result.riskScore} decision={result.decision} />

              {/* 6. Enterprise AI Audit Log */}
              <EnterpriseAIAuditLog result={result} upiId={upiId} amount={parseFloat(amount)} />

              {/* 7. Detection Engines Engaged */}
              <DetectionEnginesUsed />

              {/* 8. Official Bank Transaction Receipt */}
              <BetterTransactionReceipt
                result={result}
                upiId={upiId}
                amount={parseFloat(amount)}
                remark={remark}
                cfg={decisionConfig[result.decision]}
              />

              {/* 9. Context & Trust Badges Panel */}
              <ContextTrustBadgesPanel ctx={browserCtx} />

              <button
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-4 text-xs font-extrabold tracking-widest uppercase border-2 border-white bg-black text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                RESET SIMULATOR & TEST NEW PAYMENT
              </button>
            </div>
          )}

          {/* PHASE: VERIFYING (Verification Screen Modal) */}
          {phase === 'verifying' && (
            <div className="pixel-card pixel-corners p-6 sm:p-8 border-2 border-yellow-400 bg-black space-y-6 font-mono">
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <div className="flex items-center gap-2 text-yellow-400 font-bold text-xs uppercase tracking-widest">
                  <ShieldCheck className="w-5 h-5" />
                  IDENTITY VERIFICATION REQUIRED
                </div>
                <StatusBadge text="Verification Required" variant="yellow" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                PaySentinel detected a behavioral shift. Select a verification method to complete your transfer of <strong>{fmtINR(parseFloat(amount))}</strong> to <strong>{upiId}</strong>.
              </p>

              {/* Tab Selector */}
              <div className="flex border border-white/20">
                <button
                  onClick={() => setVerifyTab('otp')}
                  className={`flex-1 py-3 text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 border-r border-white/20 transition-colors ${
                    verifyTab === 'otp' ? 'bg-white text-black' : 'bg-black text-slate-400 hover:text-white'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" /> OTP SMS
                </button>
                <button
                  onClick={() => setVerifyTab('face')}
                  className={`flex-1 py-3 text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 border-r border-white/20 transition-colors ${
                    verifyTab === 'face' ? 'bg-white text-black' : 'bg-black text-slate-400 hover:text-white'
                  }`}
                >
                  <ScanFace className="w-3.5 h-3.5" /> FACE ID (DEMO)
                </button>
                <button
                  onClick={() => setVerifyTab('contact')}
                  className={`flex-1 py-3 text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors ${
                    verifyTab === 'contact' ? 'bg-white text-black' : 'bg-black text-slate-400 hover:text-white'
                  }`}
                >
                  <PhoneCall className="w-3.5 h-3.5" /> TRUSTED CALL
                </button>
              </div>

              {/* Tab Content */}
              {verifyTab === 'otp' && (
                <div className="space-y-4 p-4 border border-white/20 bg-white/5">
                  <div className="text-[10px] text-slate-300">Enter 6-digit OTP sent to registered mobile *****4821:</div>
                  <input
                    type="text"
                    maxLength={6}
                    value={otpInput}
                    onChange={e => setOtpInput(e.target.value)}
                    placeholder="849201"
                    className="w-full bg-black border border-white/40 text-center text-lg font-bold tracking-[0.5em] text-white py-3 outline-none focus:border-white font-mono"
                  />
                  <div className="text-[9px] text-slate-500 text-center">Demo OTP: 849201 (or click verify directly)</div>
                </div>
              )}

              {verifyTab === 'face' && (
                <div className="flex flex-col items-center py-6 space-y-3 p-4 border border-white/20 bg-white/5">
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center animate-pulse">
                    <ScanFace className="w-8 h-8 text-yellow-400" />
                  </div>
                  <div className="text-xs text-white font-bold">Simulating On-Device Biometric Scan</div>
                  <div className="text-[10px] text-green-400">✓ Facial geometry matched with device enclave</div>
                </div>
              )}

              {verifyTab === 'contact' && (
                <div className="space-y-2 p-4 border border-white/20 bg-white/5 text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <PhoneCall className="w-4 h-4 text-green-400" /> Confirming with Guardian / Bank Operator
                  </div>
                  <p className="text-[10px] text-slate-400">Emergency contact confirmation signal transmitted. Authorization code approved.</p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setPhase('result')}
                  className="flex-1 py-3 text-xs font-bold tracking-widest uppercase border border-white/40 bg-black text-white hover:bg-white/10"
                >
                  BACK TO REPORT
                </button>
                <button
                  onClick={handleCompleteVerification}
                  disabled={verifyLoading}
                  className="flex-1 py-3 text-xs font-extrabold tracking-widest uppercase bg-yellow-400 text-black hover:bg-yellow-300 flex items-center justify-center gap-2 border border-yellow-300"
                >
                  {verifyLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <><Check className="w-4 h-4" /> AUTHORIZE PAYMENT</>}
                </button>
              </div>
            </div>
          )}

          {/* PHASE: SUCCESS */}
          {phase === 'success' && (
            <div className="pixel-card pixel-corners p-8 border-2 border-green-400 bg-black text-center space-y-6 font-mono">
              <div className="w-20 h-20 rounded-full border-4 border-green-400 bg-green-400/10 mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(74,222,128,0.4)]">
                <CheckCircle2 className="w-10 h-10 text-green-400 animate-bounce" />
              </div>

              <div className="space-y-2">
                <StatusBadge text="Approved" variant="green" />
                <h3 className="text-lg font-extrabold text-green-400 tracking-widest uppercase mt-2">PAYMENT SUCCESSFUL</h3>
                <p className="text-xs text-slate-300">
                  Transaction of <strong className="text-white">{fmtINR(parseFloat(amount) || 0)}</strong> to <strong className="text-white">{upiId}</strong> was authorized cleanly.
                </p>
                <div className="text-[10px] text-slate-400 border border-white/20 inline-block px-3 py-1 mt-2 font-mono break-all">
                  REF: {result?.transactionId || generateProductionTxId()}
                </div>
              </div>

              <button
                onClick={handleReset}
                className="btn-pixel-primary text-xs py-3 px-8 mx-auto inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> TEST ANOTHER PAYMENT
              </button>
            </div>
          )}

          {/* PHASE: BLOCKED */}
          {phase === 'blocked' && (
            <div className="pixel-card pixel-corners p-8 border-2 border-red-500 bg-black space-y-6 font-mono text-center">
              <div className="w-20 h-20 rounded-full border-4 border-red-500 bg-red-500/10 mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.4)]">
                <AlertOctagon className="w-10 h-10 text-red-500" />
              </div>

              <div className="space-y-2">
                <StatusBadge text="Blocked" variant="red" />
                <h3 className="text-lg font-extrabold text-red-500 tracking-widest uppercase mt-2">TRANSACTION BLOCKED BY PAYSENTINEL</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Multiple critical fraud indicators (screen share / untrusted VPA / voice cloning spectrum) were detected before authorization. Money remains safe in your account.
                </p>
              </div>

              <div className="p-4 bg-red-500/10 border border-red-500/50 text-left text-xs space-y-1 text-slate-200">
                <div className="font-bold text-red-400 uppercase text-[10px]">Bank Security Instructions:</div>
                <div>• Do NOT transfer money if instructed on an active phone call.</div>
                <div>• Close any active screen sharing application (AnyDesk, TeamViewer).</div>
                <div>• Call your bank support hotline to verify payee VPA.</div>
              </div>

              <button
                onClick={handleReset}
                className="btn-pixel-ghost text-xs py-3 px-8 mx-auto inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> RETURN TO SIMULATOR
              </button>
            </div>
          )}

          {/* Today's Live Banking Metrics */}
          <LiveBankingMetrics />

          {/* Recent Transactions Audit Log with Sorting */}
          <RecentTransactions />
        </div>

      </div>
    </section>
  );
};

export default LiveSimulator;
