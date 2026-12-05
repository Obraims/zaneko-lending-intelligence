import React, { useState, useMemo } from 'react';
import { BookOpen, HelpCircle, Search, Calendar, Clock, ArrowRight, ChevronRight, X, ChevronDown, ChevronUp, ShieldCheck, Mail, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const faqList = [
    {
        id: 'hallucination',
        category: 'Accuracy & Traceability',
        question: 'How does Zaneko.ai guarantee zero hallucination in financial underwriting?',
        answer: 'Unlike general consumer AI models, Zaneko separates textual generation from data extraction using deterministic coordinate matching. Every figure extracted from tax spreadsheets or appraisal files contains bounding-box pixel metadata pinpointing the exact page, table, row, and column of the raw PDF. These coordinates are compiled into mathematical validation gates. If our layout parser discovers inconsistent totals during compliance cross-checking (e.g. cross-referencing interest expenses on tax schedules), the agent immediately stops and raises an exception flag for manual review, ensuring that inaccurate or imagined statistics can never enter the credit memo.'
    },
    {
        id: 'frameworks',
        category: 'DIY vs Platform',
        question: 'Why should an enterprise select Zaneko over building agents with Python frameworks like LangChain or CrewAI?',
        answer: 'DIY developer frameworks are exceptional for initial hackathons, but fail in institutional banking. Over 85% of custom agent projects fail to reach production because stitching logs, maintaining vector search, tracing prompt injections, and implementing SOC 2 security from scratch is incredibly complex. Furthermore, general models are unstable: minor upgrades to closed-source systems (e.g., OpenAI or Anthropic base weights) instantly shift prompt boundaries, causing policies to drift. Zaneko compiles business policies into immutable structural rules, isolates operational environments, logs all traces in auditor-ready bundles, and delivers a fully managed production system in 30 days.'
    },
    {
        id: 'integrations',
        category: 'Integrations & Core Banking',
        question: 'What core banking systems and CRM databases does Zaneko support?',
        answer: 'Zaneko features pre-built bi-directional connectors for major Loan Origination Systems (LOS) and Customer Relationship Managers (CRM), including Salesforce, nCino, FIS, and Fiserv. For regional banks utilizing localized Windows file servers or network folders, we deploy a lightweight, SOC 2 Type II-audited Active Gateway. This gateway securely monitors network files, syncs documents with standard AES-256 keys, and feeds data streams directly into the isolated Zaneko model without forcing banks to modify their core database backends.'
    },
    {
        id: 'security',
        category: 'Audit & Compliance',
        question: 'Is Zaneko.ai fully SOC 2 Type II compliant and regulator-auditable?',
        answer: 'Yes. Zaneko is fully audited for SOC 2 Type II compliance. Security is our absolute priority. We do not use borrower documents to retrain public models. Every agent transaction, system prompt, extraction path, and verification log is recorded in an immutable, append-only ledger. Risk officers can instantly compile these transactions into OCC-compliant (Office of the Comptroller of the Currency) and FDIC-compliant audit packets, providing federal examiners with complete transparency into the credit decision lifecycle.'
    },
    {
        id: 'onboarding',
        category: 'SLA & Onboarding',
        question: 'How long does it take to calibrate Zaneko on our bank’s specific credit policies?',
        answer: 'Calibration takes less than 30 days. We assign a dedicated delivery architect to compile your credit handbook, risk criteria, loan checklists, and historically approved credit memos. Our compiler automatically formulates these parameters into declarative validation gates. Within 3 weeks, we deploy a production-ready, custom-themed sandbox. Once your risk team verifies that the models correctly flag historical exceptions, we provide a guaranteed Go-Live transition under our strict SLA.'
    }
];
const blogList = [
    {
        id: 'sacco-risk-management',
        title: 'Agentic Underwriting in Kenya: Tackling Sacco Portfolio Risks',
        excerpt: 'How Kenyan Saccos are utilizing secure AI agent networks to prevent guarantor default loops, enforce statutory limits, and eliminate manual credit memo delays.',
        content: [
            'In Kenya\'s cooperative financial ecosystem, Saccos (Savings and Credit Co-operative Societies) serve as the lifelines for millions of entrepreneurs and salaried employees. However, credit committees face persistent operational challenges: backlogged applications, manual verification of pay-slips, and "guarantor feedback loops" where members cross-guarantee loans without real deposit backing.',
            'Zaneko.ai introduces a highly secure, automated agent framework specifically customized for cooperative structures. Rather than hoping a generative chat model obeys general prompts, Zaneko compiles Sacco bylaws into strict mathematical validation parameters.',
            'For example, the system locks the member borrowing multiplier at exactly 3.00x of accumulated deposits. It cross-references applicant files with mobile money receipts and PDF ledger logs, scanning for metadata footprints. If records indicate a deficit in peer guarantor shares, the system instantly flags the file with a tailored remedy—such as suggesting a deposit top-up or recommending a reduction in the current loan size.',
            'By replacing weeks of manual deliberations with real-time audit files, credit officers can make safe, trace-backed lending decisions inside minutes while drastically cutting down on non-performing loans (NPLs).'
        ],
        category: 'Sacco Fintech',
        author: {
            name: 'Sylvia Kamau',
            role: 'Principal Sacco Architect',
            avatar: 'SK'
        },
        readTime: '4 min read',
        date: 'Jun 3, 2026',
        tags: ['Cooperative Lending', 'Guarantor Risk', 'Kenyan Fintech']
    },
    {
        id: 'payslip-seventeen-rule',
        title: 'Enforcing Kenya\'s 1/3 Pay-slip Law with AI Policy Compilers',
        excerpt: 'An in-depth look at Kenya Employment Act Sec 19. How automated compliance engines eliminate loan-to-salary calculation errors at scale.',
        content: [
            'Under Section 19 of the Kenya Employment Act, employers must guarantee that an employee\'s total deductions do not exceed two-thirds of their basic salary—meaning at least one-third (33.33%) of their net monthly salary must remain untouched.',
            'For check-off loan products, this statutory ceiling protects both the member and the Sacco from over-indebtedness. Yet, manually computing this on complex, multi-page pay-slips with variable allowances, PAYE, and housing levies introduces substantial risk of human math errors.',
            'Zaneko\'s Declarative Policy Compiler automatically structures Section 19 variables. The layout engine extracts basic wages, nets out active tax obligations, processes current external debt, and calculates the precise maximum installment amount that remains compliant.',
            'If a loan officer tries to approve an installment that would tip the borrower\'s net take-home pay to 32.5%, the system immediately triggers a hard logic hold. This level of compliance safety guarantees that cooperatives satisfy all SASRA standards automatically.'
        ],
        category: 'Compliance & Law',
        author: {
            name: 'Erick Mwangi',
            role: 'Head of Legal & Compliance',
            avatar: 'EM'
        },
        readTime: '5 min read',
        date: 'May 18, 2026',
        tags: ['SASRA Guidelines', 'Employment Act', 'Credit Audit']
    },
    {
        id: 'preventing-credit-hacks',
        title: 'Data Sovereignty: Preventing Prompt Exploits in Banking AI',
        excerpt: 'Why standard RAG setups and consumer AI platforms leak borrower telemetry, and why Zaneko utilizes isolated, SOC 2 Type II audited sandboxes.',
        content: [
            'Stitching together open-source AI frameworks to automate bank workflows seems attractive initially, but presents massive security and structural risks. When an organization feeds high-volume private member statements, ID keys, and tax records into public public models, it exposes that data to leaks and compliance violations.',
            'Furthermore, standard generative chatbots suffer from "prompt injection" or "policy drift"—where slight variations in customer responses can trick the model into bypassing credit limits.',
            'Zaneko mitigates these vulnerabilities by operating dedicated client sandboxes with end-to-end data isolation. All loan documents are scanned and verified inside a secure workspace, strictly hidden from outside visual or telemetry tracking. No member file is ever used to retrain public models.',
            'To provide complete oversight, each decision is written onto an unalterable audit ledger. Every extracted bank ledger value, guarantor credit calculation, and multiplier check is accessible in a clean, OCC/FDIC compliant export package, ensuring that your examiners receive bulletproof evidence during institutional audits.'
        ],
        category: 'AI Security',
        author: {
            name: 'Davis Ochola',
            role: 'SVP of Information Security',
            avatar: 'DO'
        },
        readTime: '6 min read',
        date: 'Apr 25, 2026',
        tags: ['SOC 2 Type II', 'Data Sovereignty', 'Zero Hallucination']
    }
];
export default function BlogAndFAQ() {
    const [activeTab, setActiveTab] = useState('blog');
    const [blogCategory, setBlogCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPost, setSelectedPost] = useState(null);
    const [openFaqId, setOpenFaqId] = useState('hallucination');
    // Search & Filter Blogs
    const filteredBlogs = useMemo(() => {
        return blogList.filter(post => {
            const matchesCategory = blogCategory === 'All' || post.category === blogCategory;
            const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
            return matchesCategory && matchesSearch;
        });
    }, [blogCategory, searchQuery]);
    // Search FAQs
    const filteredFAQs = useMemo(() => {
        if (!searchQuery)
            return faqList;
        return faqList.filter(faq => faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.category.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [searchQuery]);
    const handleToggleFaq = (id) => {
        setOpenFaqId(openFaqId === id ? null : id);
    };
    return (<div className="bg-slate-900 border-b border-slate-800 py-20 scroll-mt-16" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-450 px-3 py-1 rounded-full text-xs font-mono font-bold mb-4 border border-emerald-500/15">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse"/>
            <span>Zaneko Knowledge Base</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl font-sans">
            Insights & Regulatory Audits
          </h2>
          <p className="mt-3 text-sm text-slate-300 leading-normal font-sans">
            Explore technical analyses of Sacco credit risk parameters, statutory pay-slip laws, and regulatory compliance answers.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-950 border border-slate-850 p-1 rounded-xl flex items-center space-x-1" id="knowledge-tab-controls">
            <button onClick={() => {
            setActiveTab('blog');
            setSearchQuery('');
        }} className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs font-bold font-sans transition-all active:scale-95 ${activeTab === 'blog'
            ? 'bg-emerald-500 text-slate-950 shadow-md'
            : 'text-slate-400 hover:text-white'}`} id="tab-btn-blog">
              <BookOpen className="w-4 h-4"/>
              <span>Sacco Ledger Insights</span>
            </button>
            <button onClick={() => {
            setActiveTab('faq');
            setSearchQuery('');
        }} className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs font-bold font-sans transition-all active:scale-95 ${activeTab === 'faq'
            ? 'bg-emerald-500 text-slate-950 shadow-md'
            : 'text-slate-400 hover:text-white'}`} id="tab-btn-faq">
              <HelpCircle className="w-4 h-4"/>
              <span>Regulatory FAQs</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-10 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4"/>
          </div>
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={activeTab === 'blog' ? "Search articles, tags or parameters..." : "Search regulatory questions..."} className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-all font-sans" id="knowledge-search-input"/>
          {searchQuery && (<button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-4 flex items-center text-slate-550 hover:text-slate-300">
              <X className="w-4 h-4"/>
            </button>)}
        </div>

        {/* ===================== BLOG TAB ===================== */}
        <AnimatePresence mode="wait">
          {activeTab === 'blog' && (<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.2 }} key="blog-pane" className="space-y-8" id="blog-section-panel">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2" id="blog-category-filters">
                {['All', 'Sacco Fintech', 'Compliance & Law', 'AI Security'].map((cat) => (<button key={cat} onClick={() => setBlogCategory(cat)} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold font-mono transition-all border ${blogCategory === cat
                    ? 'bg-emerald-500/10 border-emerald-500/80 text-emerald-400'
                    : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-white hover:border-slate-750'}`}>
                    {cat}
                  </button>))}
              </div>

              {/* Blog Posts Grid */}
              {filteredBlogs.length > 0 ? (<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredBlogs.map((post) => (<motion.article key={post.id} className="bg-slate-950 border border-slate-850 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-750 transition-all cursor-pointer group hover:translate-y-[-2px] shadow-sm relative overflow-hidden" onClick={() => setSelectedPost(post)}>
                      <div className="space-y-4">
                        {/* Tags and Category */}
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded">
                            {post.category}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 flex items-center space-x-1">
                            <Clock className="w-3.5 h-3.5 text-slate-500"/>
                            <span>{post.readTime}</span>
                          </span>
                        </div>

                        {/* Title and Excerpt */}
                        <div className="space-y-2">
                          <h3 className="text-lg font-bold text-slate-100 group-hover:text-emerald-400 transition-colors font-sans leading-snug">
                            {post.title}
                          </h3>
                          <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Footer Autor Info */}
                      <div className="border-t border-slate-900/80 pt-4 mt-6 flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-7 h-7 rounded-full bg-slate-850 flex items-center justify-center font-mono text-[10px] text-emerald-400 font-bold border border-slate-750">
                            {post.author.avatar}
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold text-slate-200">{post.author.name}</p>
                            <p className="text-[9px] text-slate-500 font-mono">{post.author.role}</p>
                          </div>
                        </div>

                        <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                          <span>Read</span>
                          <ChevronRight className="w-4 h-4"/>
                        </span>
                      </div>
                    </motion.article>))}
                </div>) : (<div className="text-center py-16 bg-slate-950/45 border border-slate-850 rounded-2xl">
                  <p className="text-sm text-slate-500 font-mono">No insights articles match your search parameters.</p>
                  <button onClick={() => { setSearchQuery(''); setBlogCategory('All'); }} className="mt-3 text-xs text-emerald-400 font-medium underline">
                    Reset filters
                  </button>
                </div>)}
            </motion.div>)}

          {activeTab === 'faq' && (<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.2 }} key="faq-pane" className="space-y-4 max-w-4xl mx-auto" id="faq-section-panel">
              {/* FAQ Accordions */}
              {filteredFAQs.length > 0 ? (filteredFAQs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (<div key={item.id} className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden transition-all duration-150 shadow-sm">
                      <button onClick={() => handleToggleFaq(item.id)} className="w-full text-left p-5 flex justify-between items-center space-x-4 focus:outline-none focus:bg-slate-900/30">
                        <div>
                          <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest block mb-1">
                            {item.category}
                          </span>
                          <span className="font-bold text-white text-sm sm:text-base block font-sans leading-normal">
                            {item.question}
                          </span>
                        </div>
                        <span className="text-slate-400 flex-shrink-0 bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                          {isOpen ? <ChevronUp className="w-4.5 h-4.5 text-emerald-400"/> : <ChevronDown className="w-4.5 h-4.5"/>}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="border-t border-slate-900 bg-slate-900/20">
                            <div className="p-5 text-xs sm:text-sm text-slate-350 leading-relaxed font-sans">
                              {item.answer}
                            </div>
                          </motion.div>)}
                      </AnimatePresence>
                    </div>);
            })) : (<div className="text-center py-16 bg-slate-950/45 border border-slate-850 rounded-2xl">
                  <p className="text-sm text-slate-500 font-mono">No diagnostic questions match your inquiry query.</p>
                  <button onClick={() => setSearchQuery('')} className="mt-3 text-xs text-emerald-400 font-medium underline">
                    Clear search query
                  </button>
                </div>)}
            </motion.div>)}
        </AnimatePresence>

        {/* Advisory Sidebar Help Box */}
        <div className="mt-16 bg-slate-950 border border-slate-850/80 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/25 text-emerald-450 flex-shrink-0 mt-1">
              <ShieldCheck className="w-6 h-6"/>
            </div>
            <div>
              <p className="text-sm font-bold text-white font-sans">Speak with a Sacco Portfolio Officer</p>
              <p className="text-xs text-slate-400 max-w-md mt-1 leading-normal font-sans">
                Ready to review check-off safety rules, system multipliers, or perform a custom policy compilation? Let\'s align on a live WhatsApp dialogue.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <a href="https://wa.me/254743717285?text=Hello%20Zaneko.ai!%20I%30am%20viewing%20the%20Knowledge%20Base%20and%20would%20like%20to%20review%20cooperative%20automations." target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95">
              <span>Connect on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5"/>
            </a>
            <a href="mailto:architecture@zaneko.ai" className="flex items-center justify-center space-x-1.5 bg-slate-900 hover:bg-slate-855 border border-slate-750 text-slate-300 py-2.5 px-4 rounded-xl text-xs font-semibold font-mono">
              <Mail className="w-3.5 h-3.5"/>
              <span>architecture@zaneko.ai</span>
            </a>
          </div>
        </div>

      </div>

      {/* ===================== DEEP-DIVE READ BLOG ARTICLE DRAWER/MODAL ===================== */}
      <AnimatePresence>
        {selectedPost && (<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPost(null)} className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" id="blog-modal-backdrop"/>

            {/* Panel */}
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ type: 'spring', damping: 25, stiffness: 350 }} className="relative w-full max-w-3xl max-h-[85vh] bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden" id="blog-reader-panel">
              {/* Header and dismiss */}
              <div className="sticky top-0 bg-slate-950 border-b border-slate-900 px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center space-x-2 text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1 rounded">
                  <BookOpen className="w-3.5 h-3.5 mr-1"/>
                  <span>{selectedPost.category}</span>
                </div>
                <button onClick={() => setSelectedPost(null)} className="p-1.5 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-slate-100 transition-colors" id="close-reader-btn">
                  <X className="w-5 h-5"/>
                </button>
              </div>

              {/* Scrollable Content Viewport */}
              <div className="overflow-y-auto px-8 py-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {/* Meta details */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-xs text-slate-505 font-mono">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1"/>
                      {selectedPost.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1"/>
                      {selectedPost.readTime}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                    {selectedPost.title}
                  </h1>
                </div>

                {/* Author badge */}
                <div className="flex items-center space-x-3 bg-slate-900/40 p-3 rounded-xl border border-slate-900/80 w-fit">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center font-mono text-xs text-emerald-400 font-bold border border-emerald-500/20">
                    {selectedPost.author.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">{selectedPost.author.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{selectedPost.author.role}</p>
                  </div>
                </div>

                {/* Main Paragraphs content */}
                <div className="space-y-5 text-sm leading-relaxed text-slate-300 font-sans border-t border-slate-900 pt-6">
                  {selectedPost.content.map((p, idx) => (<p key={idx} className="mb-4">
                      {p}
                    </p>))}
                </div>

                {/* Highlight Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900">
                  {selectedPost.tags.map((tag, tIdx) => (<span key={tIdx} className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 rounded-full py-0.5">
                      #{tag}
                    </span>))}
                </div>

                {/* CTA call to direct interaction inside pop up */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 mt-6">
                  <h4 className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-widest">Interactive Compliance System Demo</h4>
                  <p className="text-xs text-slate-400 leading-normal">
                    Would your cooperative credit pipeline benefit from automated mathematical vetting based on Section 19 employment laws and share deposits limits? Live consultation is open.
                  </p>
                  <a href={`https://wa.me/254743717285?text=Hello%20Zaneko.ai!%20I%20just%20read%20your%20article%20"${encodeURIComponent(selectedPost.title)}"%2520and%2520would%2520love%2520to%2520know%2520more.`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold transition-all">
                    <span>Connect with Portfolio Lead</span>
                    <ArrowRight className="w-3.5 h-3.5"/>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>)}
      </AnimatePresence>
    </div>);
}
