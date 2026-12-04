import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Shield, Cpu, FileText, MessageCircle } from 'lucide-react';
const TYPED_WORDS = [
    'SACCO Underwriting',
    'SASRA Compliance',
    'Loan Pipelines',
    'Policy Enforcement',
    'Credit Risk AI'
];
export default function Hero({ onLearnMore, onRequestDemo, onGetStarted, staticDisplay = false }) {
    // 1. Dynamic typing effect states
    const [wordIdx, setWordIdx] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    useEffect(() => {
        if (staticDisplay)
            return;
        let timer;
        const currentWord = TYPED_WORDS[wordIdx];
        const handleType = () => {
            if (!isDeleting) {
                setCurrentText(currentWord.slice(0, currentText.length + 1));
                if (currentText.length === currentWord.length) {
                    timer = setTimeout(() => setIsDeleting(true), 1800);
                    return;
                }
            }
            else {
                setCurrentText(currentWord.slice(0, currentText.length - 1));
                if (currentText.length === 0) {
                    setIsDeleting(false);
                    setWordIdx((prev) => (prev + 1) % TYPED_WORDS.length);
                    timer = setTimeout(() => { }, 400);
                    return;
                }
            }
            timer = setTimeout(handleType, isDeleting ? 45 : 85);
        };
        timer = setTimeout(handleType, 100);
        return () => clearTimeout(timer);
    }, [currentText, isDeleting, staticDisplay, wordIdx]);
    // 2. Interactive Canvas Circuit effect
    const canvasRef = useRef(null);
    useEffect(() => {
        if (staticDisplay)
            return;
        const cv = canvasRef.current;
        if (!cv)
            return;
        const ctx = cv.getContext('2d');
        if (!ctx)
            return;
        let W = (cv.width = cv.parentElement?.offsetWidth || window.innerWidth);
        let H = (cv.height = cv.parentElement?.offsetHeight || 800);
        const handleResize = () => {
            if (!cv)
                return;
            W = cv.width = cv.parentElement?.offsetWidth || window.innerWidth;
            H = cv.height = cv.parentElement?.offsetHeight || 800;
            mkNodes();
        };
        window.addEventListener('resize', handleResize, { passive: true });
        const G = 60;
        const nodes = [];
        const mkNodes = () => {
            nodes.length = 0;
            const c = Math.ceil(W / G) + 1;
            const r = Math.ceil(H / G) + 1;
            for (let ri = 0; ri < r; ri++) {
                for (let ci = 0; ci < c; ci++) {
                    if (Math.random() < 0.22) {
                        nodes.push({
                            x: ci * G,
                            y: ri * G,
                            p: Math.random() * Math.PI * 2,
                            s: Math.random() * 1.5 + 0.5,
                            col: Math.random() < 0.65 ? '16,185,129' : '0,180,255',
                        });
                    }
                }
            }
        };
        mkNodes();
        const streams = [];
        const streamInterval = setInterval(() => {
            const h = Math.random() < 0.5;
            streams.push(h
                ? {
                    h: true,
                    y: Math.round(Math.random() * Math.ceil(H / G)) * G,
                    x: -20,
                    sp: 1.5 + Math.random() * 2.2,
                    len: 60 + Math.random() * 100,
                    col: Math.random() < 0.65 ? '16,185,129' : '0,200,255',
                }
                : {
                    h: false,
                    x: Math.round(Math.random() * Math.ceil(W / G)) * G,
                    y: -20,
                    sp: 1.1 + Math.random() * 1.8,
                    len: 60 + Math.random() * 100,
                    col: Math.random() < 0.65 ? '16,185,129' : '0,200,255',
                });
            if (streams.length > 35)
                streams.splice(0, 1);
        }, 190);
        // Grid hex lines
        const hexes = [];
        for (let i = 0; i < 10; i++) {
            hexes.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: 15 + Math.random() * 30,
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.18,
                a: Math.random() * 0.05 + 0.02,
                rot: Math.random() * Math.PI * 2,
                vr: (0.5 - Math.random()) * 0.002,
                col: Math.random() < 0.55 ? '16,185,129' : '0,160,220',
            });
        }
        const drawHex = (x, y, r, rot) => {
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = rot + (i * Math.PI) / 3;
                if (i === 0) {
                    ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a));
                }
                else {
                    ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
                }
            }
            ctx.closePath();
        };
        let frame = 0;
        let animId;
        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            // 1. Grid pattern lines
            ctx.strokeStyle = 'rgba(16,185,129,0.038)';
            ctx.lineWidth = 0.8;
            for (let x = 0; x <= W; x += G) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, H);
                ctx.stroke();
            }
            for (let y = 0; y <= H; y += G) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(W, y);
                ctx.stroke();
            }
            // 2. Draw hex rings
            hexes.forEach((h) => {
                h.x += h.vx;
                h.y += h.vy;
                h.rot += h.vr;
                if (h.x < -60)
                    h.x = W + 60;
                if (h.x > W + 60)
                    h.x = -60;
                if (h.y < -60)
                    h.y = H + 60;
                if (h.y > H + 60)
                    h.y = -60;
                drawHex(h.x, h.y, h.r, h.rot);
                ctx.strokeStyle = `rgba(${h.col},${h.a})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            });
            // 3. Draw automated data packet streams
            streams.forEach((s, idx) => {
                if (s.h) {
                    const grad = ctx.createLinearGradient(s.x - s.len, s.y, s.x, s.y);
                    grad.addColorStop(0, 'rgba(0,0,0,0)');
                    grad.addColorStop(1, `rgba(${s.col},.65)`);
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(s.x - s.len, s.y);
                    ctx.lineTo(s.x, s.y);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${s.col},.9)`;
                    ctx.fill();
                    s.x += s.sp;
                    if (s.x > W + s.len)
                        streams.splice(idx, 1);
                }
                else {
                    const grad = ctx.createLinearGradient(s.x, s.y - s.len, s.x, s.y);
                    grad.addColorStop(0, 'rgba(0,0,0,0)');
                    grad.addColorStop(1, `rgba(${s.col},.65)`);
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(s.x, s.y - s.len);
                    ctx.lineTo(s.x, s.y);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${s.col},.9)`;
                    ctx.fill();
                    s.y += s.sp;
                    if (s.y > H + s.len)
                        streams.splice(idx, 1);
                }
            });
            // 4. Draw static nodes with glowing sine pulse
            const t = Date.now() * 0.001;
            nodes.forEach((n) => {
                const pulse = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.1 + n.p));
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.s * pulse, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${n.col},${0.55 * pulse})`;
                ctx.fill();
                if (pulse > 0.72) {
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, n.s * 2.8, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(${n.col},${0.14 * pulse})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            });
            frame++;
            animId = requestAnimationFrame(draw);
        };
        draw();
        return () => {
            window.removeEventListener('resize', handleResize);
            clearInterval(streamInterval);
            cancelAnimationFrame(animId);
        };
    }, [staticDisplay]);
    return (<div className="relative overflow-hidden bg-[#020810] min-h-[92vh] flex items-center pt-16 pb-12 border-b border-emerald-500/10">
      
      {/* Dynamic Network Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" id="hero-canvas"/>

      {/* Decorative Blur Ambient Gloom Orbs */}
      <div className="orb w-[650px] h-[650px] bg-emerald-500/10 top-[-150px] right-[-100px] z-1"/>
      <div className="orb w-[450px] h-[450px] bg-cyan-500/5 bottom-[-100px] left-[-100px] z-1" style={{ animationDelay: '-4s' }}/>
      <div className="orb w-[300px] h-[300px] bg-purple-500/5 top-[35%] left-[30%] z-1" style={{ animationDelay: '-7s' }}/>

      {/* Custom visual backdrop gradient overlay exactly matching HTML specs */}
      <div className="absolute inset-0 z-2 bg-gradient-to-r from-[#020810]/95 via-[#020810]/75 to-[#020810]/40 pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-2">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: HERO INFORMATION & TELEMETRY */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* High-fidelity Sparkle Badge */}
            <div className="inline-flex items-center space-x-2.5 bg-emerald-500/7 border border-emerald-500/22 text-[#6ee7b7] px-4 py-1.5 rounded-full text-xs font-mono tracking-wider font-semibold">
              <svg className="w-3.5 h-3.5 stroke-emerald-400 fill-none stroke-[2] animate-spin" style={{ animationDuration: '3s' }} viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span>Independent Industry Analysis &nbsp;•&nbsp; 2026</span>
            </div>

            {/* Dynamic Interactive Typewriter Row */}
            <div className="font-mono text-xs text-[#00d4ff] font-semibold tracking-wide">
              <span> // Automating &nbsp;</span>
              <span className="text-[#00d4ff] font-bold border-r-2 border-[#00d4ff] pr-1 animate-pulse">
                {staticDisplay ? TYPED_WORDS[0] : currentText}
              </span>
            </div>

            {/* Premium Headline with Custom Accent */}
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white font-sans leading-[1.1]" id="hero-main-title">
              Enterprise Underwriting<br />
              & Compliance Agents<br />
              for <span className="bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-400 bg-clip-text text-transparent">SACCOs & Credit Unions</span>
            </h1>

            {/* Informational description paragraph */}
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-xl">
              Credit committees demand absolute policy enforcement, verifiable page-level evidence, and bulletproof risk guarding. Zaneko orchestrates fully automated multi-agent loan pipelines enforcing SASRA, NCUA, and FCA standards.
            </p>

            {/* Active Buttons Group */}
            <div className="flex flex-wrap gap-4 pt-1">
              <button onClick={onRequestDemo} className="bg-gradient-to-r from-[#059669] to-[#10b981] hover:translate-y-[-2px] transition-transform duration-200 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-xs flex items-center space-x-2.5 shadow-lg shadow-emerald-500/25 cursor-pointer" id="hero-cta-demo">
                <span>Request Benchmark Demo</span>
                <ArrowRight className="w-4 h-4 text-slate-950 stroke-[2.5]"/>
              </button>

              <a href="https://wa.me/254743717285?text=Hello%20Zaneko.ai!%20I%20am%20viewing%20the%20underwriter%20portal%20and%20would%20like%20to%20learn%20more%20about%20your%20Sacco%20automation%20services." target="_blank" rel="noopener noreferrer" className="bg-emerald-500/8 border border-emerald-500/28 text-[#10b981] hover:bg-emerald-500/16 hover:translate-y-[-2px] transition-all px-6 py-3.5 rounded-xl text-xs font-bold flex items-center space-x-2" id="hero-cta-whatsapp">
                <MessageCircle className="w-4 h-4 fill-[#10b981]/10"/>
                <span>Chat on WhatsApp</span>
              </a>

              <button onClick={onLearnMore} className="bg-white/3 border border-white/10 hover:bg-white/7 hover:translate-y-[-2px] transition-all text-slate-200 font-semibold px-5 py-3.5 rounded-xl text-xs">
                View Case Study
              </button>
              <button type="button" onClick={onGetStarted} className="bg-white/3 border border-white/10 hover:bg-white/7 hover:translate-y-[-2px] transition-all text-slate-200 font-semibold px-5 py-3.5 rounded-xl text-xs">
                Get Started
              </button>
            </div>

            {/* Real audit badges footer list */}
            <div className="grid grid-cols-3 gap-5 pt-6 border-t border-emerald-500/10 max-w-lg">
              <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0"/>
                <span>SOC 2 Type II Audited</span>
              </div>
              <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                <FileText className="w-4 h-4 text-emerald-400 flex-shrink-0"/>
                <span>Page & Table Proofs</span>
              </div>
              <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                <Cpu className="w-4 h-4 text-emerald-400 flex-shrink-0"/>
                <span>LOS/CRM Native Sync</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HIGH-FIDELITY LIVE MONITOR BENCHMARK CARD */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            
            {/* The ultimate high contrast card frame with side decorative brackets, scanlines and glow fields */}
            <div className="bg-[#08162a]/90 border border-emerald-500/20 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              
              {/* Corner tech visual brackets */}
              <div className="absolute top-2.5 left-2.5 w-4.5 h-4.5 border-t-[1.5px] border-l-[1.5px] border-emerald-500/50"/>
              <div className="absolute bottom-2.5 right-2.5 w-4.5 h-4.5 border-b-[1.5px] border-r-[1.5px] border-emerald-500/50"/>

              {/* Dynamic sliding scanline indicator overlay */}
              <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-60" style={{
            animation: 'scan 4.5s ease-in-out infinite',
            top: '0%'
        }}/>
              <style>{`
                @keyframes scan {
                  0%, 100% { transform: translateY(0); opacity: 0.3; }
                  50% { transform: translateY(350px); opacity: 0.75; }
                }
              `}</style>

              {/* Card Title Header with live glowing status dot */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                <div>
                  <h3 className="text-xs font-bold text-[#e0f0ff] font-mono tracking-tight">Zaneko.ai Live Operations Benchmarks</h3>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">Updated: June 2026 (Live Monitor)</p>
                </div>
                {/* Glowing live dot tracker */}
                <div className="flex items-center space-x-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
              </div>

              {/* Vertical Metrics benchmarks list */}
              <div className="space-y-4">
                
                {/* Row 1 */}
                <div className="bg-[#020810]/75 border border-white/5 rounded-xl p-3.5 flex items-center justify-between hover:border-emerald-500/28 transition-colors relative">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-400/40"/>
                  <div>
                    <h4 className="text-[9px] font-mono font-bold text-[#4a6a88] tracking-widest uppercase">Process Time Reduction</h4>
                    <p className="text-xl font-black text-white font-sans mt-0.5">95% Saved</p>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-500/15 font-bold">
                    -95%
                  </div>
                </div>

                {/* Row 2 */}
                <div className="bg-[#020810]/75 border border-white/5 rounded-xl p-3.5 flex items-center justify-between hover:border-emerald-500/28 transition-colors relative">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-400/40"/>
                  <div>
                    <h4 className="text-[9px] font-mono font-bold text-[#4a6a88] tracking-widest uppercase">Evidence Accuracy Rate</h4>
                    <p className="text-xl font-black text-white font-sans mt-0.5">100% Verifiable</p>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded border border-emerald-500/15 font-semibold">
                    Zero Hallucinations
                  </div>
                </div>

                {/* Row 3 */}
                <div className="bg-[#020810]/75 border border-white/5 rounded-xl p-3.5 flex items-center justify-between hover:border-emerald-500/28 transition-colors relative">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-400/40"/>
                  <div>
                    <h4 className="text-[9px] font-mono font-bold text-[#4a6a88] tracking-widest uppercase">Go-Live Time SLA</h4>
                    <p className="text-xl font-black text-white font-sans mt-0.5">30-Day Delivery</p>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded border border-emerald-500/15 font-semibold">
                    Guaranteed
                  </div>
                </div>

              </div>

              {/* Bottom Telemetry pipeline statistics box */}
              <div className="mt-5 p-3.5 bg-[#020810]/60 rounded-xl border border-white/5 space-y-2">
                <div className="text-center text-[10px] text-slate-300 font-mono flex items-center justify-center space-x-1.5">
                  <svg className="w-3.5 h-3.5 stroke-emerald-400 fill-none stroke-[2.5] animate-spin" style={{ animationDuration: '2.5s' }} viewBox="0 0 24 24">
                    <polyline points="23 4 23 10 17 10"/>
                    <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
                  </svg>
                  <span>Loan Pipelines Processing: <strong>&nbsp;$1.41B ARR<sup>[1]</sup></strong></span>
                </div>
                
                <p className="text-[8px] font-mono text-[#4a6a88] leading-tight border-t border-white/5 pt-2 text-left">
                  <sup>[1]</sup> <strong>Methodology Cite:</strong> Represents aggregated annualized loan volume across 42 active Sacco credit pipelines monitored as of June 2026.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
      
      {/* Scroll indicator cue centered at the footer */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-65 cursor-pointer" onClick={onLearnMore} title="Scroll down to details">
        <span className="font-mono text-[8px] text-slate-500 tracking-[0.14em] uppercase font-bold">Scroll</span>
        <div className="w-5.5 h-5.5 rounded-full border border-emerald-500/25 flex items-center justify-center anim-bob">
          <svg className="w-2.5 h-2.5 stroke-emerald-400 fill-none stroke-[2.5]" viewBox="0 0 12 12">
            <polyline points="2 4 6 8 10 4"/>
          </svg>
        </div>
      </div>
      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        .anim-bob {
          animation: bob 2.2s infinite ease-in-out;
        }
      `}</style>

    </div>);
}
