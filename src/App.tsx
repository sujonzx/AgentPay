import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["How It Works", "Demo", "Features", "Security"];

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "", style = {} }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`, ...style
    }}>{children}</div>
  );
}

function SvgIcon({ name, size = 16, color = "currentColor", className = "" }: { name: string; size?: number; color?: string; className?: string }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className };
  switch (name) {
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
          <path d="M12 1v2m0 18v2m11-11h-2M3 12H1m16.95 5.05l-1.4-1.4M6.45 6.45l-1.4-1.4m0 13.9l1.4-1.4M18.55 6.45l1.4-1.4" />
        </svg>
      );
    case "play":
      return (
        <svg {...common}>
          <path d="M8 5l11 7-11 7V5z" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M4 5h16v11H8l-4 4V5z" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="6" y1="18" x2="18" y2="6" />
        </svg>
      );
    case "robot":
      return (
        <svg {...common}>
          <rect x="6" y="7" width="12" height="10" rx="2" />
          <path d="M8 7V5h8v2" />
          <circle cx="9" cy="11" r="1" fill={color} stroke="none" />
          <circle cx="15" cy="11" r="1" fill={color} stroke="none" />
          <path d="M9 15h6" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="M5 13l4 4L19 7" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6" />
          <path d="M17 17l4 4" />
        </svg>
      );
    case "payment":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="10" rx="2" />
          <path d="M3 11h18" />
          <path d="M7 15h3" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4v16M7 7c3 3 6 3 9 0M7 17c3-3 6-3 9 0" />
        </svg>
      );
    case "package":
      return (
        <svg {...common}>
          <path d="M3 8l9-5 9 5v8l-9 5-9-5V8z" />
          <path d="M12 3v18M3 8l9 5 9-5" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M13 2L7 13h5l-1 9 8-11h-5l1-7z" />
        </svg>
      );
    case "clipboard":
      return (
        <svg {...common}>
          <path d="M8 3h8a2 2 0 0 1 2 2v2H6V5a2 2 0 0 1 2-2z" />
          <rect x="6" y="7" width="12" height="14" rx="2" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l8 4v5c0 5-3.6 9.8-8 11-4.4-1.2-8-6-8-11V7l8-4z" />
          <path d="M9.5 12.5l2 2 4-4" />
        </svg>
      );
    case "key":
      return (
        <svg {...common}>
          <circle cx="7" cy="17" r="3" />
          <path d="M10 17h4l3-3" />
          <path d="M17 14v-2" />
        </svg>
      );
    case "analytics":
      return (
        <svg {...common}>
          <path d="M6 19V9M12 19V5M18 19v-7" />
          <path d="M4 9h4M10 5h4M16 12h4" />
        </svg>
      );
    case "link":
      return (
        <svg {...common}>
          <path d="M10 14a3 3 0 0 1 4.24 0l1.42 1.42a3 3 0 0 1-4.24 4.24l-1.42-1.42" />
          <path d="M14 10a3 3 0 0 1-4.24 0L8.34 8.58a3 3 0 0 1 4.24-4.24l1.42 1.42" />
        </svg>
      );
    case "plug":
      return (
        <svg {...common}>
          <path d="M8 3h8v6a4 4 0 0 1-8 0V3z" />
          <path d="M10 19v2m4-2v2" />
          <path d="M10 11v4h4v-4" />
        </svg>
      );
    default:
      return <svg {...common} />;
  }
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(99,102,241,0.18)", border: "1px solid rgba(99,102,241,0.4)", color: "#a5b4fc", borderRadius: 999, padding: "4px 14px", fontSize: 13, fontWeight: 600, letterSpacing: 0.4 }}>
      <SvgIcon name="spark" size={12} color="#a5b4fc" />
      {children}
    </span>
  );
}

function GlassCard({ children, style = {}, className = "", onMouseEnter, onMouseLeave }: { children: React.ReactNode; style?: React.CSSProperties; className?: string; onMouseEnter?: (e: React.MouseEvent<HTMLDivElement>) => void; onMouseLeave?: (e: React.MouseEvent<HTMLDivElement>) => void }) {
  return (
    <div className={className} style={{
      background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
      borderRadius: 20, backdropFilter: "blur(12px)", ...style
    }} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>{children}</div>
  );
}

// ── DASHBOARD PREVIEW ──────────────────────────────────────────────
function Dashboard() {
  const lines = [
    { t: 0,    txt: "$ agent.create({ name: 'WeatherBot', budget: '1 USDC' })", c: "#a5b4fc" },
    { t: 800,  txt: "✔ Agent created  [0x4f3a...c12e]", c: "#34d399" },
    { t: 1600, txt: "$ agent.run('Get weather in Dhaka')", c: "#a5b4fc" },
    { t: 2400, txt: "→ Routing to OpenWeatherMap API…", c: "#fbbf24" },
    { t: 3100, txt: "→ Signing micropayment  $0.0100 USDC…", c: "#fbbf24" },
    { t: 3900, txt: "✔ Payment confirmed  [tx: 0x8b2d…]", c: "#34d399" },
    { t: 4600, txt: '✔ Result: { city:"Dhaka", temp:"32°C", sky:"Partly cloudy" }', c: "#34d399" },
    { t: 5400, txt: "• Agent idle — budget remaining: 0.99 USDC", c: "#94a3b8" },
  ];
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);

  function run() {
    setShown(0); setRunning(true);
    lines.forEach(({ t }, i) => setTimeout(() => setShown(i + 1), t + 100));
    setTimeout(() => setRunning(false), lines[lines.length - 1].t + 600);
  }

  return (
    <GlassCard style={{ padding: 0, overflow: "hidden", maxWidth: 680, margin: "0 auto" }}>
      {/* title bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(0,0,0,0.2)" }}>
        {["#f87171","#fbbf24","#34d399"].map(c => <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
        <span style={{ marginLeft: 8, fontSize: 12, color: "#64748b", fontFamily: "monospace" }}>agentpay — terminal</span>
        <button onClick={run} disabled={running} style={{ marginLeft: "auto", background: running ? "rgba(99,102,241,0.3)" : "rgba(99,102,241,0.9)", color: "#fff", border: "none", borderRadius: 8, padding: "5px 14px", fontSize: 12, fontWeight: 700, cursor: running ? "not-allowed" : "pointer", transition: "background 0.2s", display: "inline-flex", alignItems: "center", gap: 8 }}>
          {running ? "Running…" : <><SvgIcon name="play" size={12} color="#fff" />Run Demo</>}
        </button>
      </div>
      {/* terminal body */}
      <div style={{ padding: "20px 22px", minHeight: 230, fontFamily: "monospace", fontSize: 13, lineHeight: 2 }}>
        {shown === 0 && !running && (
          <span style={{ color: "#475569" }}>Click "Run Demo" to watch AgentPay in action…</span>
        )}
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} style={{ color: l.c, opacity: 0.95 }}>{l.txt}</div>
        ))}
        {running && shown < lines.length && (
          <span style={{ color: "#6366f1", animation: "blink 1s infinite" }}>▌</span>
        )}
      </div>
      {/* stats bar */}
      <div style={{ display: "flex", gap: 0, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        {[["Tasks Run","1,284"],["USDC Spent","$0.0128"],["Avg Latency","1.3s"],["Success","99.9%"]].map(([k,v]) => (
          <div key={k} style={{ flex: 1, padding: "12px 0", textAlign: "center", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0" }}>{v}</div>
            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{k}</div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

// ── SECTIONS ───────────────────────────────────────────────────────
function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "100px 24px 60px", position: "relative" }}>
      {/* glow blobs */}
      <div style={{ position: "absolute", top: "15%", left: "20%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "30%", right: "15%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%)", filter: "blur(40px)", pointerEvents: "none" }} />

      <FadeIn delay={0}><Badge>Powered by USDC · Stablecoin Payments</Badge></FadeIn>
      <FadeIn delay={0.1}>
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.2rem)", fontWeight: 800, lineHeight: 1.12, margin: "28px 0 22px", maxWidth: 780, background: "linear-gradient(135deg, #e2e8f0 30%, #a5b4fc 70%, #c084fc 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          AI Agents That Can Pay and Execute Tasks
        </h1>
      </FadeIn>
      <FadeIn delay={0.2}>
        <p style={{ fontSize: "clamp(1rem, 2vw, 1.22rem)", color: "#94a3b8", maxWidth: 560, lineHeight: 1.75, marginBottom: 40 }}>
          Automate work, pay APIs instantly with USDC, and get results in seconds.
        </p>
      </FadeIn>
      <FadeIn delay={0.3} className="">
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={() => scrollToSection("Demo")} style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 24px rgba(99,102,241,0.4)", transition: "transform 0.15s,box-shadow 0.15s" }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.transform = "translateY(-2px)"; (e.target as HTMLElement).style.boxShadow = "0 8px 32px rgba(99,102,241,0.55)"; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.transform = ""; (e.target as HTMLElement).style.boxShadow = "0 4px 24px rgba(99,102,241,0.4)"; }}>
            Try Demo
          </button>
          <button onClick={() => window.open("https://agentpay.docs", "_blank")} style={{ background: "rgba(255,255,255,0.06)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.13)", borderRadius: 12, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "background 0.15s" }}
            onMouseEnter={(e) => (e.target as HTMLElement).style.background = "rgba(255,255,255,0.11)"}
            onMouseLeave={(e) => (e.target as HTMLElement).style.background = "rgba(255,255,255,0.06)"}>
            View Docs →
          </button>
        </div>
      </FadeIn>
      <FadeIn delay={0.45} className="" style={{ width: "100%", marginTop: 70 }}>
        <div style={{ marginTop: 70, width: "100%" }}><Dashboard /></div>
      </FadeIn>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", icon: "robot", title: "Create Agent", desc: "Spin up an autonomous agent in seconds. Set a name, assign a USDC budget, and configure permissions." },
    { n: "02", icon: "clipboard", title: "Assign Task", desc: "Give your agent a plain-English task. It understands context and figures out which APIs to call." },
    { n: "03", icon: "bolt", title: "Agent Pays & Executes", desc: "The agent signs a micropayment in USDC, calls the API, and returns verified results — all in under 2 seconds." },
  ];
  return (
    <section id="How It Works" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <FadeIn><div style={{ textAlign: "center", marginBottom: 64 }}>
        <Badge>How It Works</Badge>
        <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#e2e8f0", margin: "18px 0 10px" }}>Three steps to autonomous action</h2>
        <p style={{ color: "#64748b", fontSize: 16 }}>From zero to paid API result in under a minute.</p>
      </div></FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
        {steps.map(({ n, icon, title, desc }, i) => (
          <FadeIn key={n} delay={i * 0.12}>
            <GlassCard style={{ padding: 32, height: "100%" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#6366f1", letterSpacing: 2, marginBottom: 16 }}>STEP {n}</div>
              <div style={{ fontSize: 38, marginBottom: 14 }}><SvgIcon name={icon} size={38} color="#a5b4fc" /></div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#e2e8f0", marginBottom: 10 }}>{title}</h3>
              <p style={{ color: "#94a3b8", lineHeight: 1.75, fontSize: 14.5 }}>{desc}</p>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ── MOCK RESULTS per keyword ───────────────────────────────────────
function getMockResult(task: string) {
  const t = task.toLowerCase();
  if (t.includes("weather"))   return '{ city: "Dhaka", temp: "32°C", sky: "Partly cloudy", humidity: "78%" }';
  if (t.includes("price") || t.includes("btc") || t.includes("bitcoin")) return '{ asset: "BTC", price: "$62,450.12", change_24h: "+2.3%", source: "CoinGecko" }';
  if (t.includes("news"))      return '{ headline: "AI adoption hits record high in 2026", source: "TechCrunch", published: "2h ago" }';
  if (t.includes("translate")) return '{ input: task, translated: "কাজটি সম্পন্ন হয়েছে।", lang: "Bengali", confidence: "99%" }';
  if (t.includes("stock") || t.includes("aapl") || t.includes("tesla")) return '{ ticker: "AAPL", price: "$189.40", change: "+0.8%", market: "NASDAQ" }';
  return `{ status: "success", task: "${task.slice(0,28)}…", processed_at: "${new Date().toISOString()}", tokens_used: 142 }`;
}

function getApiName(task: string) {
  const t = task.toLowerCase();
  if (t.includes("weather"))   return "OpenWeatherMap API";
  if (t.includes("btc") || t.includes("bitcoin") || t.includes("price")) return "CoinGecko API";
  if (t.includes("news"))      return "NewsData.io API";
  if (t.includes("translate")) return "DeepL Translate API";
  if (t.includes("stock") || t.includes("aapl") || t.includes("tesla")) return "Polygon.io API";
  return "AgentPay Data API";
}

function InteractiveDemo() {
  const [task, setTask] = useState("Get weather in Dhaka");
  const [logs, setLogs] = useState<{ icon: string; label: string; color: string; type: string; id: number }[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [latency, setLatency] = useState("5.2");
  const logRef = useRef<HTMLDivElement>(null);

  const SUGGESTIONS = [
    "Get weather in Dhaka",
    "Bitcoin price now",
    "Latest AI news",
    "Translate: Task complete",
    "AAPL stock price",
  ];

  function buildSteps(t: string) {
    const api = getApiName(t);
    const result = getMockResult(t);
    return [
      { delay: 0,    icon: "robot", label: "Thinking…",                     color: "#a5b4fc", type: "info" },
      { delay: 900,  icon: "search", label: `Found API — ${api}`,            color: "#fbbf24", type: "info" },
      { delay: 1800, icon: "payment", label: "Sending payment — $0.0100 USDC", color: "#fbbf24", type: "info" },
      { delay: 2700, icon: "check", label: "Payment confirmed [tx: 0x9c1f…]", color: "#34d399", type: "success" },
      { delay: 3500, icon: "globe", label: `Calling ${api}…`,               color: "#a5b4fc", type: "info" },
      { delay: 4400, icon: "package", label: "Parsing response…",             color: "#a5b4fc", type: "info" },
      { delay: 5100, icon: "check", label: `Result: ${result}`,             color: "#34d399", type: "result" },
    ];
  }

  function runAgent() {
    if (running || !task.trim()) return;
    setLogs([]); setDone(false); setRunning(true);
    const steps = buildSteps(task);
    steps.forEach(({ delay, icon, label, color, type }, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, { icon, label, color, type, id: i }]);
        if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
        if (i === steps.length - 1) { 
          setRunning(false); 
          setDone(true); 
          setLatency((5.1 + Math.random() * 0.4).toFixed(2));
        }
      }, delay);
    });
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) { if (e.key === "Enter") runAgent(); }

  return (
    <GlassCard style={{ maxWidth: 720, margin: "0 auto", overflow: "hidden" }}>
      {/* header */}
      <div style={{ padding: "18px 24px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.15)" }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: running ? "#34d399" : "#4b5563", boxShadow: running ? "0 0 8px #34d399" : "none", transition: "all 0.4s" }} />
        <span style={{ fontSize: 13, fontWeight: 700, color: "#94a3b8", fontFamily: "monospace" }}>agentpay — interactive runner</span>
        {done && <span style={{ marginLeft: "auto", fontSize: 12, color: "#34d399", fontWeight: 700 }}>● Done · $0.0100 spent</span>}
        {running && <span style={{ marginLeft: "auto", fontSize: 12, color: "#fbbf24", fontWeight: 700 }}>● Running…</span>}
      </div>

      <div style={{ padding: 24 }}>
        {/* suggestions */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
          {SUGGESTIONS.map(s => (
            <button key={s} onClick={() => { setTask(s); setLogs([]); setDone(false); }}
              style={{ fontSize: 11, padding: "4px 10px", borderRadius: 999, border: "1px solid rgba(99,102,241,0.3)", background: task === s ? "rgba(99,102,241,0.2)" : "transparent", color: task === s ? "#a5b4fc" : "#64748b", cursor: "pointer", transition: "all 0.15s", fontWeight: 600 }}
              onMouseEnter={e => { if (task !== s) e.currentTarget.style.borderColor = "rgba(99,102,241,0.6)"; }}
              onMouseLeave={e => { if (task !== s) e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)"; }}>
              {s}
            </button>
          ))}
        </div>

        {/* input row */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "0 16px", gap: 10, transition: "border-color 0.2s" }}
            onFocusCapture={e => e.currentTarget.style.borderColor = "rgba(99,102,241,0.6)"}
            onBlurCapture={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
            <SvgIcon name="chat" size={18} color="#a5b4fc" />
            <input value={task} onChange={e => { setTask(e.target.value); setLogs([]); setDone(false); }} onKeyDown={handleKey}
              placeholder="Describe your task… e.g. 'Get weather in Tokyo'"
              style={{ flex: 1, background: "none", border: "none", outline: "none", color: "#e2e8f0", fontSize: 14, padding: "14px 0", fontFamily: "inherit" }} />
            {task && <button onClick={() => { setTask(""); setLogs([]); setDone(false); }} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", padding: 0, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><SvgIcon name="close" size={18} color="#475569" /></button>}
          </div>
          <button onClick={runAgent} disabled={running || !task.trim()}
            style={{ background: running ? "rgba(99,102,241,0.4)" : "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, padding: "0 24px", fontSize: 14, fontWeight: 700, cursor: running ? "not-allowed" : "pointer", whiteSpace: "nowrap", boxShadow: running ? "none" : "0 4px 20px rgba(99,102,241,0.4)", transition: "all 0.2s", minWidth: 120, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {running ? <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Spinner />Running</span> : <><SvgIcon name="play" size={14} color="#fff" />Run Agent</>}
          </button>
        </div>

        {/* log output */}
        <div ref={logRef} style={{ background: "rgba(0,0,0,0.35)", borderRadius: 14, border: "1px solid rgba(255,255,255,0.07)", minHeight: 220, maxHeight: 280, overflowY: "auto", padding: logs.length ? "12px 0" : 0, fontFamily: "monospace", fontSize: 13, scrollBehavior: "smooth", display: "flex", flexDirection: "column", justifyContent: logs.length ? "flex-start" : "center" }}>
          {logs.length === 0 && !running ? (
            <div style={{ textAlign: "center", color: "#334155", padding: 24 }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}><SvgIcon name="robot" size={32} color="#6366f1" /></div>
              <div style={{ fontSize: 13 }}>Enter a task and hit <strong style={{ color: "#6366f1" }}>Run Agent</strong> to begin</div>
            </div>
          ) : (
            logs.map(({ id, icon, label, color, type }) => (
              <div key={id} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "8px 18px", animation: "fadeSlide 0.35s ease", borderLeft: type === "result" ? "3px solid #34d399" : type === "success" ? "3px solid #34d399" : "3px solid transparent", background: type === "result" ? "rgba(52,211,153,0.05)" : "transparent" }}>
                <span style={{ fontSize: 15, marginTop: 1, flexShrink: 0 }}><SvgIcon name={icon} size={16} color={color} /></span>
                <div style={{ flex: 1 }}>
                  <span style={{ color, lineHeight: 1.6, wordBreak: "break-word" }}>{label}</span>
                  {type === "result" && (
                    <div style={{ marginTop: 6, fontSize: 11, color: "#475569" }}>
                      ● Completed in {latency}s · 1 USDC wallet · tx verified
                    </div>
                  )}
                </div>
                <span style={{ fontSize: 11, color: "#334155", flexShrink: 0, marginTop: 2 }}>{new Date().toLocaleTimeString()}</span>
              </div>
            ))
          )}
          {running && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 18px", color: "#475569", fontSize: 13 }}>
              <Spinner size={12} /> <span>Agent working…</span>
            </div>
          )}
        </div>

        {/* cost estimate bar */}
        {logs.length > 0 && (
          <div style={{ marginTop: 14, display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[["Steps", logs.length + (running ? "…" : "")],["Cost","$0.0100 USDC"],["Latency", done ? "~5.2s" : "…"],["Status", null as React.ReactNode]].map(([k,v]) => {
              const content = k === "Status"
                ? done
                  ? <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><SvgIcon name="check" size={14} color="#34d399" />Success</span>
                  : <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><SvgIcon name="search" size={14} color="#fbbf24" />Running</span>
                : v;
              return (
                <div key={String(k)} style={{ flex: 1, minWidth: 90, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "10px 14px", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 10, color: "#475569", fontWeight: 700, marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#e2e8f0" }}>{content}</div>
              </div>
              );
            })}
          </div>
        )}
      </div>
    </GlassCard>
  );
}

function Spinner({ size = 14 }) {
  return (
    <span style={{ display: "inline-block", width: size, height: size, border: `2px solid rgba(255,255,255,0.15)`, borderTop: `2px solid #a5b4fc`, borderRadius: "50%", animation: "spin 0.7s linear infinite", flexShrink: 0 }} />
  );
}

function DemoSection() {
  return (
    <section id="Demo" style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <FadeIn><div style={{ textAlign: "center", marginBottom: 56 }}>
        <Badge>Interactive Demo</Badge>
        <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#e2e8f0", margin: "18px 0 10px" }}>Try it yourself</h2>
        <p style={{ color: "#64748b", fontSize: 16 }}>Type any task — watch the agent think, pay, and return a result in real time.</p>
      </div></FadeIn>
      <FadeIn delay={0.1}><InteractiveDemo /></FadeIn>
    </section>
  );
}

function Features() {
  const feats = [
    { icon: "bolt", title: "Instant Stablecoin Payments", desc: "Pay any API with USDC in milliseconds. No banks, no delays, no FX risk — just programmable money.", tag: "Payments" },
    { icon: "robot", title: "Autonomous Execution", desc: "Agents understand natural language tasks, choose the right tools, and execute end-to-end without human input.", tag: "AI" },
    { icon: "payment", title: "Micropayments", desc: "Pay fractions of a cent per call. AgentPay routes stablecoin micropayments efficiently with near-zero fees.", tag: "Efficiency" },
    { icon: "link", title: "API Marketplace", desc: "Browse a growing registry of payable APIs. Weather, data, AI, compute — all accessible with one agent.", tag: "Ecosystem" },
    { icon: "analytics", title: "Real-time Analytics", desc: "Track every payment and task execution in a live dashboard. Full audit trail, always.", tag: "Observability" },
    { icon: "plug", title: "Easy Integration", desc: "A single SDK call is all it takes. Works with any stack — Python, Node, or REST.", tag: "Developer" },
  ];
  return (
    <section id="Features" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <FadeIn><div style={{ textAlign: "center", marginBottom: 64 }}>
        <Badge>Features</Badge>
        <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#e2e8f0", margin: "18px 0 10px" }}>Everything agents need to act</h2>
        <p style={{ color: "#64748b", fontSize: 16 }}>Built for speed, autonomy, and the on-chain economy.</p>
      </div></FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {feats.map(({ icon, title, desc, tag }, i) => (
          <FadeIn key={title} delay={i * 0.08}>
            <GlassCard style={{ padding: 28, height: "100%", transition: "border-color 0.2s, transform 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.4)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.09)"; (e.currentTarget as HTMLElement).style.transform = ""; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <span style={{ fontSize: 32, display: "inline-flex" }}><SvgIcon name={icon} size={32} color="#a5b4fc" /></span>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#6366f1", background: "rgba(99,102,241,0.1)", borderRadius: 6, padding: "3px 9px" }}>{tag}</span>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: "#e2e8f0", marginBottom: 8 }}>{title}</h3>
              <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.75 }}>{desc}</p>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Security() {
  const items = [
    { icon: "shield", title: "Spending Limits", desc: "Set hard caps per agent, per task, or per time window. Agents can never exceed their allocated budget — enforced on-chain." },
    { icon: "key", title: "Wallet Ownership", desc: "You hold the keys. AgentPay never custodies your funds. Agents sign transactions on your behalf using delegated signing." },
    { icon: "search", title: "Transparent Transactions", desc: "Every payment is recorded on a public ledger. Inspect any transaction, at any time, with full cryptographic proof." },
  ];
  return (
    <section id="Security" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(168,85,247,0.06) 100%)", border: "1px solid rgba(99,102,241,0.18)", borderRadius: 28, padding: "60px 48px" }}>
        <FadeIn><div style={{ textAlign: "center", marginBottom: 56 }}>
          <Badge>Security</Badge>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#e2e8f0", margin: "18px 0 10px" }}>Built with trust at the core</h2>
          <p style={{ color: "#64748b", fontSize: 16 }}>Your funds, your rules. Always.</p>
        </div></FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
          {items.map(({ icon, title, desc }, i) => (
            <FadeIn key={title} delay={i * 0.1}>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(99,102,241,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#e2e8f0" }}>{title}</h3>
                <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.75 }}>{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { label: "Docs", url: "https://agentpay.docs" },
    { label: "Pricing", url: "https://agentpay.com/pricing" },
    { label: "Blog", url: "https://agentpay.com/blog" },
    { label: "GitHub", url: "https://github.com/agentpay" },
    { label: "Twitter", url: "https://twitter.com/agentpay" },
  ];

  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.07)", padding: "48px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg,#6366f1,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", cursor: "pointer" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>AgentPay</div>
          <div style={{ color: "#475569", fontSize: 13, marginTop: 4 }}>AI agents that pay. Results you trust.</div>
        </div>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          {links.map(({ label, url }) => (
            <button key={label} onClick={() => window.open(url, "_blank")} style={{ background: "none", border: "none", color: "#64748b", fontSize: 14, cursor: "pointer", transition: "color 0.15s", padding: 0 }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#a5b4fc"}
              onMouseLeave={(e) => (e.target as HTMLElement).style.color = "#64748b"}>{label}</button>
          ))}
        </div>
        <div style={{ color: "#334155", fontSize: 13 }}>© 2026 AgentPay. All rights reserved.</div>
      </div>
    </footer>
  );
}

// ── APP ────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg, #060812 0%, #0c1024 40%, #0f0c1e 100%)", color: "#e2e8f0", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} } @keyframes spin { to { transform: rotate(360deg); } } @keyframes fadeSlide { from { opacity:0; transform:translateX(-8px); } to { opacity:1; transform:translateX(0); } }`}</style>

      {/* Navbar */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", backdropFilter: scrolled ? "blur(16px)" : "none", background: scrolled ? "rgba(6,8,18,0.8)" : "transparent", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none", transition: "all 0.3s" }}>
        <div style={{ fontSize: 20, fontWeight: 800, background: "linear-gradient(135deg,#6366f1,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>AgentPay</div>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollToSection(l)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: 14, cursor: "pointer", display: window.innerWidth < 640 ? "none" : "block", transition: "color 0.15s", padding: 0 }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#e2e8f0"}
              onMouseLeave={(e) => (e.target as HTMLElement).style.color = "#94a3b8"}>{l}</button>
          ))}
          <button onClick={() => scrollToSection("Demo")} style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 10, padding: "8px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "transform 0.15s, box-shadow 0.15s", boxShadow: "0 4px 12px rgba(99,102,241,0.3)" }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.transform = "translateY(-2px)"; (e.target as HTMLElement).style.boxShadow = "0 6px 20px rgba(99,102,241,0.4)"; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.transform = ""; (e.target as HTMLElement).style.boxShadow = "0 4px 12px rgba(99,102,241,0.3)"; }}>Get Started</button>
        </div>
      </nav>

      <Hero />
      <HowItWorks />
      <DemoSection />
      <Features />
      <Security />
      <Footer />
    </div>
  );
}