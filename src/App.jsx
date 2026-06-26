import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// 1. DESIGN SYSTEM CONFIGURATION MATRIX
// ==========================================
const PRICING_MATRIX = {
  tiers: {
    starter: {
      id: 'starter',
      name: 'Starter',
      baseRate: 29,
      description: 'Ideal for early-stage startups and small projects.',
      features: [
        'Up to 5 data sources',
        'Real-time schema drift alerts',
        '100,000 monthly transactions',
        'Standard SQL compiled queries',
        'Community Slack support'
      ]
    },
    pro: {
      id: 'pro',
      name: 'Professional',
      baseRate: 79,
      description: 'Perfect for growing engineering teams and production data.',
      features: [
        'Unlimited data sources',
        'Auto-healing transformations',
        '5,000,000 monthly transactions',
        'Advanced natural language queries',
        '150ms average query latency',
        'Priority Slack & email support (4h)'
      ],
      popular: true
    },
    enterprise: {
      id: 'enterprise',
      name: 'Enterprise',
      baseRate: 249,
      description: 'Tailored for scale, security, and complex multi-region compliance.',
      features: [
        'Dedicated isolated agents',
        'Multi-region high availability',
        'Unlimited monthly transactions',
        'Custom fine-tuned AI translation models',
        'SLA guaranteed uptime (99.99%)',
        'Dedicated Solutions Architect support'
      ]
    }
  },
  currencies: {
    USD: { rate: 1.0, tariff: 1.0, symbol: '$', label: 'USD ($)' },
    EUR: { rate: 0.92, tariff: 0.95, symbol: '€', label: 'EUR (€)' },
    INR: { rate: 83.0, tariff: 0.60, symbol: '₹', label: 'INR (₹)' }
  },
  billing: {
    monthly: { multiplier: 1.0, label: 'Monthly' },
    annual: { multiplier: 0.8, label: 'Annual' } // Flat 20% discount
  }
};

// ==========================================
// 2. FEATURE DATA
// ==========================================
const FEATURES = [
  {
    id: 0,
    title: "Intelligent Data Ingestion",
    badge: "Core Engine",
    description: "Extract, clean, and structure unstructured documents, CSVs, and JSON streams instantly. AI parses nested schemas without pre-defined models.",
    icon: (
      <svg className="w-6 h-6 text-forsythia" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    details: "Using semantic analysis, AetherData automatically maps new tables and field formats into a unified target schema, lowering manual mapping labor by 95%.",
    visual: (
      <div className="flex flex-col gap-2 p-4 bg-oceanic-noir/50 rounded-lg border border-nocturnal-expedition/30 font-mono text-xs">
        <div className="flex items-center justify-between text-[10px] text-mystic-mint border-b border-nocturnal-expedition/30 pb-2 mb-2">
          <span>SOURCE: raw_events.json</span>
          <span className="bg-nocturnal-expedition px-1.5 py-0.5 rounded text-arctic-powder">AI PARSED</span>
        </div>
        <div className="text-gray-400">{"{"}</div>
        <div className="pl-4 text-deep-saffron">"usr_id": <span className="text-forsythia">"usr_8829"</span>,</div>
        <div className="pl-4 text-deep-saffron">"created": <span className="text-forsythia">"2026-06-26T11:08:43"</span>,</div>
        <div className="pl-4 text-deep-saffron font-bold border-l-2 border-forsythia pl-3">"num": <span className="text-mystic-mint">"+1 (555) 234-9210"</span></div>
        <div className="text-gray-400">{"}"}</div>
      </div>
    )
  },
  {
    id: 1,
    title: "Auto-Healing ETL",
    badge: "Zero-Ops",
    description: "Never wake up to broken dashboards again. AetherData detects API changes and schema drift, auto-rewriting transformation SQL in real-time.",
    icon: (
      <svg className="w-6 h-6 text-deep-saffron" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    details: "When target column definitions change, the system runs local regression checks and updates ingestion statements automatically before pushing down changes.",
    visual: (
      <div className="flex flex-col gap-2 p-4 bg-oceanic-noir/50 rounded-lg border border-nocturnal-expedition/30 font-mono text-[10px]">
        <div className="flex items-center justify-between border-b border-nocturnal-expedition/30 pb-2 mb-2">
          <span className="text-deep-saffron font-bold">⚠️ DRIFT DETECTED</span>
          <span className="text-mystic-mint">HEALED</span>
        </div>
        <div className="text-red-400 line-through">SELECT usr_id, email, phone FROM users</div>
        <div className="text-mystic-mint font-bold animate-pulse">SELECT usr_id, email, COALESCE(phone_num, phone) FROM users</div>
      </div>
    )
  },
  {
    id: 2,
    title: "Anomaly Guard",
    badge: "Security",
    description: "Continuous ML monitoring flags outlier transaction rates, schema changes, and latency spikes. Alerts trigger instantly via Slack or PagerDuty.",
    icon: (
      <svg className="w-6 h-6 text-mystic-mint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    details: "AetherData maintains dynamic statistical baselines. If ingestion rates fall below 3 standard deviations, processing alerts are issued in under 12 seconds.",
    visual: (
      <div className="flex flex-col items-center justify-center p-3 bg-oceanic-noir/50 rounded-lg border border-nocturnal-expedition/30 h-28">
        <div className="w-full h-12 flex items-end gap-1 mb-2">
          <div className="w-full bg-nocturnal-expedition h-[40%] rounded-t"></div>
          <div className="w-full bg-nocturnal-expedition h-[55%] rounded-t"></div>
          <div className="w-full bg-nocturnal-expedition h-[48%] rounded-t"></div>
          <div className="w-full bg-deep-saffron h-[92%] rounded-t relative">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] bg-deep-saffron text-oceanic-noir px-0.5 rounded font-bold">SPIKE</span>
          </div>
          <div className="w-full bg-nocturnal-expedition h-[50%] rounded-t"></div>
          <div className="w-full bg-nocturnal-expedition h-[42%] rounded-t"></div>
        </div>
        <span className="text-[10px] font-mono text-gray-400">99.8% System Anomaly Guard Active</span>
      </div>
    )
  },
  {
    id: 3,
    title: "Natural Language Analytics",
    badge: "AI Query",
    description: "Let your business users search the database. Input plain English, and our agent compiles optimized SQL queries in milliseconds.",
    icon: (
      <svg className="w-6 h-6 text-forsythia" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    details: "Trained on millions of schema topologies, our semantic agent converts natural inputs into syntax-valid queries, preventing table scans and query lockups.",
    visual: (
      <div className="flex flex-col gap-2 p-3 bg-oceanic-noir/50 rounded-lg border border-nocturnal-expedition/30 font-mono text-[10px]">
        <div className="flex items-center gap-1.5 text-gray-300">
          <span className="w-1.5 h-1.5 rounded-full bg-forsythia"></span>
          <span>"Show active users grouped by country"</span>
        </div>
        <div className="bg-[#0b1721] p-2 rounded text-mystic-mint border-l-2 border-nocturnal-expedition">
          SELECT country, COUNT(*) FROM users WHERE status = 'active' GROUP BY country ORDER BY 2 DESC;
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "Universal Connectors",
    badge: "Integrations",
    description: "Sync data everywhere with one-click connectors. Integrates natively with BigQuery, Redshift, Snowflake, and Salesforce.",
    icon: (
      <svg className="w-6 h-6 text-deep-saffron" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a2 2 0 002 2h3a1 1 0 011 1v3a2 2 0 002 2 2 2 0 010 4 2 2 0 00-2 2v3a1 1 0 01-1 1h-3a2 2 0 00-2 2 2 2 0 01-4 0 2 2 0 00-2-2H5a1 1 0 01-1-1v-3a2 2 0 00-2-2 2 2 0 010-4 2 2 0 002-2V7a1 1 0 011-1h3a2 2 0 002-2V4z" />
      </svg>
    ),
    details: "Supports dynamic batch uploads and continuous CDC (Change Data Capture) feeds. Guarantees message delivery via buffered transactional write-ahead logs.",
    visual: (
      <div className="flex justify-around items-center p-3 bg-oceanic-noir/50 rounded-lg border border-nocturnal-expedition/30 h-28">
        <span className="px-2 py-1 bg-nocturnal-expedition/55 rounded border border-nocturnal-expedition font-mono text-[9px] text-gray-300">Snowflake</span>
        <svg className="w-5 h-5 text-mystic-mint animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
        <span className="px-2 py-1 bg-nocturnal-expedition/55 rounded border border-nocturnal-expedition font-mono text-[9px] text-gray-300">BigQuery</span>
        <svg className="w-5 h-5 text-mystic-mint animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
        <span className="px-2 py-1 bg-nocturnal-expedition/55 rounded border border-nocturnal-expedition font-mono text-[9px] text-gray-300">Redshift</span>
      </div>
    )
  }
];

// ==========================================
// 3. TERMINAL LOG SEQUENCE
// ==========================================
const TERMINAL_LOGS = [
  { text: "AETHERDATA v1.4.2 - INITIALIZING RUNTIME HOST...", type: "system" },
  { text: "SYS: Connecting to raw data buffer port 8089...", type: "info" },
  { text: "SYS: Listening to stream topic 'orders.json' [AWS S3]...", type: "info" },
  { text: "SYS: Ingesting transaction logs. Active rate: 21,940 records/s", type: "info" },
  { text: "WARN: Type mismatch on column 'tax_amount' (String vs Float)", type: "warn" },
  { text: "CRIT: SCHEMA DRIFT DETECTED - DB Schema does not match payload!", type: "error" },
  { text: "AI: Initiating self-healing protocol (Pattern ID: ETL-44)...", type: "heal" },
  { text: "AI: Running translation matrix logic. Resolving drift...", type: "heal" },
  { text: "AI: Altering target destination table 'analytics.stg_orders'...", type: "heal" },
  { text: "AI: Alter query compiled: ADD COLUMN tax_amount DOUBLE PRECISION;", type: "code" },
  { text: "SYS: Target updated. Re-evaluating streaming checks...", type: "info" },
  { text: "SUCCESS: PIPELINE HEALED AND ONLINE [Latency: 114ms]", type: "success" }
];

// ==========================================
// 4. TICKING COUNTDOWN COMPONENT
// ==========================================
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 12, minutes: 34, seconds: 56 });

  useEffect(() => {
    // Generate a fixed future target date to ensure the countdown always ticks for any demo visit
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 4);
    targetDate.setHours(targetDate.getHours() + 12);

    const timer = setInterval(() => {
      const difference = targetDate - new Date();
      if (difference <= 0) {
        clearInterval(timer);
        return;
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNum = (n) => String(n).padStart(2, '0');

  return (
    <span className="font-mono font-bold text-forsythia select-none tracking-wider">
      {formatNum(timeLeft.days)}d : {formatNum(timeLeft.hours)}h : {formatNum(timeLeft.minutes)}m : {formatNum(timeLeft.seconds)}s
    </span>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================
export default function App() {
  // Shared index context for Bento-to-Accordion Grid
  const [activeIndex, setActiveIndex] = useState(0);

  // Terminal state machine
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [logIndex, setLogIndex] = useState(0);

  // Email form input state
  const [email, setEmail] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Refs for Matrix-Driven Pricing (avoids parent re-renders)
  const currencySelectRef = useRef(null);
  const billingToggleRef = useRef(null);
  
  const starterPriceRef = useRef(null);
  const proPriceRef = useRef(null);
  const enterprisePriceRef = useRef(null);
  
  const starterPeriodRef = useRef(null);
  const proPeriodRef = useRef(null);
  const enterprisePeriodRef = useRef(null);

  // ------------------------------------------
  // Update Price text nodes directly (No Re-renders)
  // ------------------------------------------
  const updatePricesDOM = () => {
    if (
      !currencySelectRef.current || 
      !billingToggleRef.current || 
      !starterPriceRef.current || 
      !proPriceRef.current || 
      !enterprisePriceRef.current
    ) return;

    const currency = currencySelectRef.current.value;
    const isAnnual = billingToggleRef.current.checked;
    const billingCycle = isAnnual ? 'annual' : 'monthly';

    const currencyConfig = PRICING_MATRIX.currencies[currency];
    const billingMultiplier = PRICING_MATRIX.billing[billingCycle].multiplier;

    // Prices calculation Formula: BaseRate * (Rate * Tariff) * BillingMultiplier
    const calculate = (baseRate) => {
      const adjustedRate = currencyConfig.rate * currencyConfig.tariff;
      const rawPrice = baseRate * adjustedRate * billingMultiplier;
      return Math.round(rawPrice);
    };

    const starterVal = calculate(PRICING_MATRIX.tiers.starter.baseRate);
    const proVal = calculate(PRICING_MATRIX.tiers.pro.baseRate);
    const enterpriseVal = calculate(PRICING_MATRIX.tiers.enterprise.baseRate);

    // Apply values to DOM nodes directly
    starterPriceRef.current.textContent = `${currencyConfig.symbol}${starterVal.toLocaleString()}`;
    proPriceRef.current.textContent = `${currencyConfig.symbol}${proVal.toLocaleString()}`;
    enterprisePriceRef.current.textContent = `${currencyConfig.symbol}${enterpriseVal.toLocaleString()}`;

    // Period / Currency Labels
    const periodLabel = isAnnual ? '/mo (billed annually)' : '/mo';
    const currencySuffix = ` [${currencyConfig.label.split(' ')[0]}]`;

    starterPeriodRef.current.textContent = `${periodLabel}${currencySuffix}`;
    proPeriodRef.current.textContent = `${periodLabel}${currencySuffix}`;
    enterprisePeriodRef.current.textContent = `${periodLabel}${currencySuffix}`;
  };

  // Perform initial price updates on mount
  useEffect(() => {
    updatePricesDOM();
  }, []);

  // ------------------------------------------
  // Terminal log stream driver
  // ------------------------------------------
  useEffect(() => {
    const timer = setInterval(() => {
      if (logIndex < TERMINAL_LOGS.length) {
        setVisibleLogs((prev) => [...prev, TERMINAL_LOGS[logIndex]]);
        setLogIndex((prev) => prev + 1);
      } else {
        // Pause at the end for 3.5 seconds, then clear and loop
        clearInterval(timer);
        setTimeout(() => {
          setVisibleLogs([]);
          setLogIndex(0);
        }, 3500);
      }
    }, 850);

    return () => clearInterval(timer);
  }, [logIndex]);

  // Handle Form Submission
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setFormError('Email is required.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
    setEmail('');
  };

  return (
    <div className="relative min-h-screen text-arctic-powder">
      
      {/* Dynamic Promo Banner with Countdown (JetBrains Mono) */}
      <div className="w-full bg-[#0b1721] border-b border-nocturnal-expedition/40 text-center py-2.5 px-4 text-xs font-mono select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2">
          <span>🚀 Launch Promo: Enterprise-grade self-healing ETL pipelines. Save 20% on early access.</span>
          <div className="flex items-center gap-1">
            <span>Offer expires in:</span>
            <CountdownTimer />
          </div>
        </div>
      </div>

      {/* Header / Navigation Bar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-oceanic-noir/75 border-b border-nocturnal-expedition/20 transition-all duration-200 ease-out">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-mono text-lg font-bold tracking-tight text-arctic-powder group select-none">
            <svg className="w-6 h-6 text-forsythia group-hover:rotate-45 transition-transform duration-200 ease-out" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <span>Aether<span className="text-forsythia">Data</span></span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-forsythia transition-colors duration-150 ease-out">Features</a>
            <a href="#console-demo" className="hover:text-forsythia transition-colors duration-150 ease-out">Pipeline Demo</a>
            <a href="#pricing" className="hover:text-forsythia transition-colors duration-150 ease-out">Pricing</a>
            <div className="flex items-center gap-2 px-3 py-1 bg-nocturnal-expedition/30 rounded-full border border-nocturnal-expedition/40 text-[11px] font-mono text-mystic-mint">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>All Systems Nominal</span>
            </div>
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="#pricing" 
              className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold rounded bg-forsythia text-oceanic-noir hover:bg-deep-saffron hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 ease-out shadow-lg hover:shadow-forsythia/20"
            >
              Deploy Free
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">

        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
          {/* Ambient Background Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-nocturnal-expedition/20 rounded-full blur-[120px] pointer-events-none ambient-pulse"></div>
          <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-deep-saffron/10 rounded-full blur-[90px] pointer-events-none ambient-pulse" style={{ animationDelay: '-4s' }}></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Copy Block */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-nocturnal-expedition/30 rounded-full border border-nocturnal-expedition/40 text-xs font-mono text-mystic-mint select-none">
                <span className="text-forsythia">✔</span> AI-Driven Data Infrastructure
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-arctic-powder">
                The Autonomous Data Layer for <span className="bg-clip-text text-transparent bg-gradient-to-r from-forsythia via-deep-saffron to-mystic-mint">Modern Enterprise</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-300 max-w-2xl font-sans leading-relaxed">
                Orchestrate streaming pipelines, detect and heal schema drift, and query database clusters in natural language—all in real-time, with zero configuration.
              </p>
              
              {/* Call to Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="#pricing"
                  className="px-6 py-3 font-semibold rounded bg-forsythia text-oceanic-noir hover:bg-deep-saffron hover:-translate-y-0.5 active:translate-y-0 shadow-lg hover:shadow-forsythia/30 transition-all duration-200 ease-out text-sm"
                >
                  Start Free Sandbox
                </a>
                <a 
                  href="#console-demo"
                  className="px-6 py-3 font-semibold rounded border border-nocturnal-expedition text-arctic-powder hover:bg-nocturnal-expedition/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-out text-sm"
                >
                  Watch Demo
                </a>
              </div>

              {/* Mini Social Proof */}
              <div className="pt-8 border-t border-nocturnal-expedition/20 space-y-3">
                <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest block">Trusted by engineering leaders at:</span>
                <div className="flex flex-wrap items-center gap-6 text-sm font-semibold font-mono text-gray-500">
                  <span className="hover:text-mystic-mint transition-colors duration-150">■ CLOUDBINDER</span>
                  <span className="hover:text-mystic-mint transition-colors duration-150">▲ APEX LOGISTICS</span>
                  <span className="hover:text-mystic-mint transition-colors duration-150">● DATAFUSION</span>
                  <span className="hover:text-mystic-mint transition-colors duration-150">◆ OMNISYNC</span>
                </div>
              </div>
            </div>

            {/* Interactive Terminal Simulator Box */}
            <div id="console-demo" className="lg:col-span-5 w-full">
              <div className="bg-[#0b1219]/90 border border-nocturnal-expedition/40 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-nocturnal-expedition/70">
                {/* Header controls bar */}
                <div className="bg-[#111c25] px-4 py-3 flex items-center justify-between border-b border-nocturnal-expedition/30 select-none">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                  </div>
                  <span className="text-xs font-mono text-gray-400">bash - stream_agent.sh</span>
                  <span className="text-xs font-mono text-emerald-500 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                    LIVE
                  </span>
                </div>

                {/* Shell Logs Canvas */}
                <div className="p-5 font-mono text-xs text-left h-[280px] overflow-y-auto space-y-2 select-text scrollbar-thin">
                  {visibleLogs.map((log, index) => {
                    let typeColor = "text-gray-300";
                    if (log.type === "warn") typeColor = "text-forsythia font-semibold";
                    if (log.type === "error") typeColor = "text-red-400 font-bold bg-red-950/20 px-1 rounded border border-red-800/20";
                    if (log.type === "heal") typeColor = "text-deep-saffron font-medium";
                    if (log.type === "code") typeColor = "text-mystic-mint bg-nocturnal-expedition/30 px-1.5 py-0.5 rounded";
                    if (log.type === "success") typeColor = "text-emerald-400 font-bold bg-emerald-950/20 px-1 rounded border border-emerald-800/20";
                    if (log.type === "system") typeColor = "text-gray-500 border-b border-nocturnal-expedition/20 pb-1 w-full block";

                    return (
                      <div key={index} className="flex items-start gap-2">
                        <span className="text-gray-600 select-none">$&gt;</span>
                        <p className={`${typeColor} leading-relaxed`}>{log.text}</p>
                      </div>
                    );
                  })}

                  {/* Blinking Shell Prompt Cursor */}
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600 select-none">$&gt;</span>
                    <span className="w-2 h-4 bg-forsythia cursor-blink"></span>
                  </div>
                </div>

                {/* Status footer bar */}
                <div className="bg-[#111c25]/50 px-4 py-2 flex items-center justify-between text-[10px] font-mono text-gray-400 border-t border-nocturnal-expedition/20 select-none">
                  <span>Processed: {(logIndex * 242.4).toFixed(1)}k rows</span>
                  <span>Agent Drift Healing Rate: 100%</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Bento-to-Accordion Section */}
        <section id="features" className="py-20 bg-[#0e1b25]/40 border-y border-nocturnal-expedition/10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Heading */}
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-forsythia bg-forsythia/10 px-3 py-1 rounded-full">
                Showcase
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-arctic-powder">
                Engineered for High-Throughput Teams
              </h2>
              <p className="text-base text-gray-300 font-sans">
                Review the core operational vectors built directly into the AetherData client libraries. Hover over a card on desktop, or tap on mobile.
              </p>
            </div>

            {/* DESKTOP BENTO GRID LAYOUT */}
            <div className="hidden md:grid grid-cols-6 gap-5">
              {FEATURES.map((feat) => {
                const isActive = activeIndex === feat.id;
                // Assign layout configurations based on ID
                let colSpan = "col-span-3 h-80";
                if (feat.id === 0) colSpan = "col-span-4 h-80";
                if (feat.id === 1) colSpan = "col-span-2 h-80";
                if (feat.id === 2) colSpan = "col-span-2 h-80";
                if (feat.id === 3) colSpan = "col-span-4 h-80";
                if (feat.id === 4) colSpan = "col-span-6 h-60";

                return (
                  <div
                    key={feat.id}
                    onMouseEnter={() => setActiveIndex(feat.id)}
                    className={`relative rounded-xl overflow-hidden border p-6 flex flex-col justify-between ${feat.bgPattern} transition-all duration-300 ease-in-out cursor-pointer ${
                      isActive 
                        ? 'border-forsythia/60 bg-nocturnal-expedition/30 -translate-y-1 shadow-lg shadow-forsythia/5' 
                        : 'border-nocturnal-expedition/20 bg-nocturnal-expedition/10 hover:border-nocturnal-expedition/50 hover:bg-nocturnal-expedition/20'
                    } ${colSpan}`}
                  >
                    {/* Top half */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className={`p-2.5 rounded-lg transition-colors duration-200 ${isActive ? 'bg-forsythia/15 text-forsythia' : 'bg-nocturnal-expedition/50 text-gray-300'}`}>
                          {feat.icon}
                        </div>
                        <span className="text-[10px] font-mono tracking-wider bg-nocturnal-expedition/50 px-2 py-0.5 rounded text-mystic-mint font-semibold uppercase border border-nocturnal-expedition/30">
                          {feat.badge}
                        </span>
                      </div>
                      <h3 className={`text-lg font-bold transition-colors duration-200 ${isActive ? 'text-forsythia' : 'text-arctic-powder'}`}>
                        {feat.title}
                      </h3>
                      <p className="text-xs text-gray-300 leading-relaxed font-sans max-w-xl">
                        {feat.description}
                      </p>
                    </div>

                    {/* Interactive Showcase Preview */}
                    <div className="mt-4 transition-all duration-300 ease-in-out opacity-90 hover:opacity-100">
                      {feat.visual}
                    </div>

                    {/* Active highlight glow strip */}
                    <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-forsythia to-deep-saffron transition-all duration-300 ${isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
                  </div>
                );
              })}
            </div>

            {/* MOBILE ACCORDION LAYOUT (Touch-optimized) */}
            <div className="block md:hidden space-y-4">
              {FEATURES.map((feat) => {
                const isOpen = activeIndex === feat.id;

                return (
                  <div 
                    key={feat.id}
                    className={`rounded-xl border overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'border-forsythia/50 bg-[#0e1e28]' : 'border-nocturnal-expedition/20 bg-[#07131b]'
                    }`}
                  >
                    {/* Accordion Trigger Header */}
                    <button
                      onClick={() => setActiveIndex(feat.id)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${isOpen ? 'bg-forsythia/10 text-forsythia' : 'bg-nocturnal-expedition/40 text-gray-400'}`}>
                          {feat.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className={`font-bold text-sm ${isOpen ? 'text-forsythia' : 'text-arctic-powder'}`}>
                              {feat.title}
                            </h3>
                          </div>
                          <span className="text-[8px] font-mono tracking-wider text-mystic-mint border border-nocturnal-expedition/30 px-1 py-0.2 rounded bg-nocturnal-expedition/20">
                            {feat.badge}
                          </span>
                        </div>
                      </div>

                      {/* Expand Arrow Indicator */}
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-180 text-forsythia' : 'rotate-0'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Accordion Body Content (Uses standard CSS Grid rows transition trick) */}
                    <div 
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 border-t border-nocturnal-expedition/10' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="p-5 space-y-4 text-xs">
                          <p className="text-gray-300 font-sans leading-relaxed">
                            {feat.description}
                          </p>
                          <div className="pt-2 border-t border-nocturnal-expedition/25">
                            <span className="text-[10px] font-mono text-gray-400 block mb-2 uppercase tracking-wide">Under the hood:</span>
                            <p className="text-gray-400 mb-3 font-sans leading-relaxed">{feat.details}</p>
                            {feat.visual}
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* Pricing Section (Matrix-Driven Pricing) */}
        <section id="pricing" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-nocturnal-expedition/15 rounded-full blur-[90px] pointer-events-none ambient-pulse"></div>

          {/* Pricing Header */}
          <div className="max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-deep-saffron bg-deep-saffron/10 px-3 py-1 rounded-full">
              Scalable Plans
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-arctic-powder">
              Flexible, Predictable Pricing Tiers
            </h2>
            <p className="text-base text-gray-300 font-sans">
              Choose the perfect plan for your ingestion workload. Change cycles or currencies dynamically with zero interface lag.
            </p>

            {/* Dynamic Console Controls (Uncontrolled to bypass React re-renders) */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 bg-nocturnal-expedition/10 border border-nocturnal-expedition/25 p-4 rounded-xl max-w-xl mx-auto backdrop-blur-sm">
              
              {/* Currency Dropdown Selector */}
              <div className="flex items-center gap-3 select-none">
                <label htmlFor="currency-select" className="text-xs font-mono text-gray-300">CURRENCY:</label>
                <div className="relative">
                  <select
                    id="currency-select"
                    ref={currencySelectRef}
                    onChange={updatePricesDOM}
                    className="appearance-none bg-oceanic-noir text-xs font-mono text-arctic-powder px-3 py-2 pr-8 rounded border border-nocturnal-expedition/40 hover:border-forsythia/50 focus:outline-none cursor-pointer transition-colors duration-150"
                  >
                    {Object.entries(PRICING_MATRIX.currencies).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                    <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Billing Cycle Toggle */}
              <div className="flex items-center gap-3 select-none">
                <span className={`text-xs font-mono transition-colors duration-150`}>MONTHLY</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    id="billing-toggle"
                    ref={billingToggleRef}
                    onChange={updatePricesDOM}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-nocturnal-expedition peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-forsythia after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-forsythia/35"></div>
                </label>
                <div className="flex items-center gap-1.5">
                  <span className={`text-xs font-mono transition-colors duration-150`}>ANNUAL</span>
                  <span className="text-[9px] font-mono bg-forsythia text-oceanic-noir px-1.5 py-0.2 rounded font-bold uppercase select-none">
                    Save 20%
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Pricing Cards Layout Block (No React State triggers inside parent) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {Object.values(PRICING_MATRIX.tiers).map((tier) => {
              const isPopular = tier.popular;

              return (
                <div
                  key={tier.id}
                  className={`relative rounded-2xl p-8 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1.5 ${
                    isPopular 
                      ? 'border-forsythia bg-nocturnal-expedition/20 shadow-xl shadow-forsythia/5' 
                      : 'border-nocturnal-expedition/20 bg-nocturnal-expedition/10'
                  }`}
                >
                  {isPopular && (
                    <span className="absolute top-0 right-6 -translate-y-1/2 bg-forsythia text-oceanic-noir font-mono text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider select-none">
                      MOST POPULAR
                    </span>
                  )}

                  {/* Header Tier Details */}
                  <div className="space-y-4">
                    <h3 className="font-mono text-sm uppercase tracking-wider text-mystic-mint font-semibold">
                      {tier.name}
                    </h3>
                    <p className="text-xs text-gray-300 text-left font-sans">
                      {tier.description}
                    </p>
                    
                    {/* Price Numbers Wrapper */}
                    <div className="pt-4 border-b border-nocturnal-expedition/20 pb-6 text-left">
                      <div className="flex items-baseline gap-1.5">
                        <span 
                          id={`${tier.id}-price-display`}
                          ref={
                            tier.id === 'starter' ? starterPriceRef : 
                            tier.id === 'pro' ? proPriceRef : enterprisePriceRef
                          }
                          className="text-4xl sm:text-5xl font-mono font-bold text-arctic-powder tracking-tight"
                        >
                          {tier.id === 'starter' ? '$29' : tier.id === 'pro' ? '$79' : '$249'}
                        </span>
                        <span 
                          id={`${tier.id}-period-display`}
                          ref={
                            tier.id === 'starter' ? starterPeriodRef : 
                            tier.id === 'pro' ? proPeriodRef : enterprisePeriodRef
                          }
                          className="text-[11px] font-mono text-gray-400 select-none transition-all duration-200"
                        >
                          /mo [USD]
                        </span>
                      </div>
                    </div>

                    {/* Features list */}
                    <ul className="space-y-3.5 pt-4 text-left">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans">
                          <svg className="w-4 h-4 text-mystic-mint shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action CTA Button */}
                  <div className="pt-8">
                    <button
                      type="button"
                      className={`w-full py-3 px-4 rounded text-xs font-bold transition-all duration-150 ease-out ${
                        isPopular 
                          ? 'bg-forsythia text-oceanic-noir hover:bg-deep-saffron hover:shadow-lg hover:shadow-forsythia/25' 
                          : 'border border-nocturnal-expedition text-arctic-powder hover:bg-nocturnal-expedition/25'
                      }`}
                    >
                      Provision Sandbox
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </section>

        {/* Newsletter Signup (High-Converting Section) */}
        <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-nocturnal-expedition/20 via-nocturnal-expedition/35 to-nocturnal-expedition/20 border border-nocturnal-expedition/30 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-mystic-mint/10 rounded-full blur-[80px] pointer-events-none select-none"></div>

            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-arctic-powder font-sans">
                Subscribe to the Aether Release Notes
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                Stay updated on database integrations, schema-healing compiler releases, and telemetry specifications. No spam, ever.
              </p>

              {formSubmitted ? (
                <div className="p-4 bg-mystic-mint/10 border border-mystic-mint/40 rounded-xl text-mystic-mint text-xs font-mono animate-fade-in">
                  ✔ Subscription confirmed. Welcome to AetherData updates!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 items-stretch max-w-md mx-auto pt-2">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      id="newsletter-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your work email"
                      className="w-full bg-[#0a151d] text-xs px-4 py-3 rounded border border-nocturnal-expedition/50 focus:border-forsythia/60 focus:outline-none text-arctic-powder transition-colors duration-150 font-sans"
                    />
                    {formError && (
                      <span className="absolute -bottom-5 left-1 text-[10px] text-red-400 font-mono select-none">
                        {formError}
                      </span>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-forsythia text-oceanic-noir rounded text-xs font-bold hover:bg-deep-saffron active:scale-95 transition-all duration-150 shadow-md"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* Semantic Footer */}
      <footer className="bg-[#07131b] border-t border-nocturnal-expedition/30 py-12 px-4 sm:px-6 lg:px-8 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="space-y-4 col-span-2 sm:col-span-1">
            <a href="#" className="flex items-center gap-2 font-mono text-sm font-bold text-arctic-powder">
              <svg className="w-5 h-5 text-forsythia" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span>AetherData</span>
            </a>
            <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
              Autonomous self-healing ETL ingestion and AI semantic compiler platforms.
            </p>
            <span className="text-[10px] text-gray-500 font-mono block">
              © {new Date().getFullYear()} AetherData Inc. All rights reserved.
            </span>
          </div>

          <div className="space-y-3.5 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-mystic-mint">Platform</h4>
            <ul className="space-y-2 text-[11px] text-gray-400 font-sans">
              <li><a href="#features" className="hover:text-forsythia transition-colors duration-150">Bento Engine</a></li>
              <li><a href="#console-demo" className="hover:text-forsythia transition-colors duration-150">Terminal Shell</a></li>
              <li><a href="#pricing" className="hover:text-forsythia transition-colors duration-150">Pricing Plans</a></li>
            </ul>
          </div>

          <div className="space-y-3.5 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-mystic-mint">Resources</h4>
            <ul className="space-y-2 text-[11px] text-gray-400 font-sans">
              <li><a href="#" className="hover:text-forsythia transition-colors duration-150">API Reference</a></li>
              <li><a href="#" className="hover:text-forsythia transition-colors duration-150">Compliance & Trust</a></li>
              <li><a href="#" className="hover:text-forsythia transition-colors duration-150">System Logs</a></li>
            </ul>
          </div>

          <div className="space-y-3.5 text-left col-span-2 sm:col-span-1">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-mystic-mint">Security</h4>
            <div className="space-y-2.5">
              <p className="text-[10px] text-gray-400 font-sans">
                AetherData is SOC2 Type II Certified. Data streams are encrypted end-to-end via AES-GCM-256.
              </p>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-nocturnal-expedition/30 border border-nocturnal-expedition/40 text-[9px] font-mono text-mystic-mint">
                <span>SOC2 CERTIFIED</span>
              </div>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
