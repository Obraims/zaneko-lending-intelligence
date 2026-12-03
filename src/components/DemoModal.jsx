import React, { useState } from 'react';
import { X, Send, Mail, Sparkles, Building, Loader2, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
export default function DemoModal({ isOpen, onClose }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [bank, setBank] = useState('');
    const [specialty, setSpecialty] = useState('Sacco Underwriting');
    const [volume, setVolume] = useState('medium');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorText, setErrorText] = useState('');
    // Server metadata response
    const [aiEmailBody, setAiEmailBody] = useState('');
    const [referenceId, setReferenceId] = useState('');
    const [transportMessage, setTransportMessage] = useState('');
    const [mailSent, setMailSent] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !bank)
            return;
        setLoading(true);
        setErrorText('');
        try {
            const response = await fetch('/api/book-call', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, bank, specialty, volume })
            });
            const data = await response.json();
            if (!response.ok)
                throw new Error(data.error || 'Demo request could not be sent.');
            setAiEmailBody(data.aiEmailBody || '');
            setReferenceId(data.referenceId || '');
            setTransportMessage(data.transportMessage || '');
            setMailSent(data.mailSent || false);
            setSubmitted(true);
        }
        catch (err) {
            console.error("Booking call error:", err);
            setErrorText(err.message || 'System is compiling. Please try reserving your slot again shortly.');
        }
        finally {
            setLoading(false);
        }
    };
    const resetForm = () => {
        setName('');
        setEmail('');
        setBank('');
        setSpecialty('Sacco Underwriting');
        setVolume('medium');
        setSubmitted(false);
        setAiEmailBody('');
        setReferenceId('');
        setTransportMessage('');
        setMailSent(false);
        setErrorText('');
    };
    return (<AnimatePresence>
      {isOpen && (<div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop overlay */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-slate-950 backdrop-blur-sm"/>

          <div className="flex items-center justify-center min-h-screen p-4 md:p-6">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }} transition={{ type: 'spring', duration: 0.4 }} className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 lg:p-8 shadow-2xl overflow-hidden text-left" id="demo-modal-container">
              {/* Top Accent Strip */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-500"/>

              {/* Close button */}
              <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-950 border border-slate-805 p-1.5 rounded-lg transition-colors focus:outline-none" id="modal-close-button">
                <X className="w-4.5 h-4.5"/>
              </button>

              {!submitted ? (<form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase font-mono tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
                      <Sparkles className="w-3 h-3 animate-pulse"/>
                      <span>Request Benchmarking Suite</span>
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight font-sans">Book a Systems Demo</h3>
                    <p className="text-slate-350 text-xs mt-1 font-sans">
                      Provide your institutional credentials to schedule a live technical review with our principal systems architect and receive an automated AI response dispatch.
                    </p>
                  </div>

                  {errorText && (<div className="bg-red-500/10 border border-red-500/25 rounded-xl p-3 text-xs text-red-400 flex items-start space-x-2 font-sans animate-shake">
                      <AlertCircle className="w-4.5 h-4.5 flex-shrink-0 mt-0.5"/>
                      <span>{errorText}</span>
                    </div>)}

                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono text-slate-450 uppercase tracking-widest font-bold">Your Name</label>
                    <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Robert Vance" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors font-sans"/>
                  </div>

                  {/* Work Email field */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono text-slate-450 uppercase tracking-widest font-bold">Institutional Work Email</label>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e.g. rvance@signaturebank.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors font-sans"/>
                  </div>

                  {/* Bank / Institution name field */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="block text-[11px] font-mono text-slate-450 uppercase tracking-widest font-bold">Institution / Company Name</label>
                      <span className="text-[9px] font-mono text-slate-500">Corporate verification required</span>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Building className="w-4 h-4"/>
                      </div>
                      <input type="text" required value={bank} onChange={(e) => setBank(e.target.value)} placeholder="e.g. Signature Bank Group Inc." className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors font-sans"/>
                    </div>
                  </div>

                  {/* Selector grid specialty */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-mono text-slate-450 uppercase tracking-widest font-bold">Focus Area</label>
                      <select value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-sans">
                        <option value="Sacco Underwriting">Sacco Underwriting</option>
                        <option value="Commercial C&I">Commercial C&I</option>
                        <option value="Commercial Real Estate">Commercial Real Estate</option>
                        <option value="Consumer Credit Cards">Consumer Credit Cards</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-mono text-slate-450 uppercase tracking-widest font-bold">Annual Volume</label>
                      <select value={volume} onChange={(e) => setVolume(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-sans">
                        <option value="low">&lt; 100 Annual Loans</option>
                        <option value="medium">100 - 1,000 Loans</option>
                        <option value="high">1,000+ Annual Loans</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit core button */}
                  <button type="submit" disabled={loading} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 disabled:bg-slate-800 disabled:text-slate-500 cursor-pointer text-xs" id="modal-submit-button">
                    {loading ? (<>
                        <Loader2 className="w-4.5 h-4.5 animate-spin mr-1 text-slate-950"/>
                        <span>Generating AI Onboarding Sandbox...</span>
                      </>) : (<>
                        <span>Reserve My Systems Benchmarking Slot</span>
                        <Send className="w-4 h-4"/>
                      </>)}
                  </button>
                </form>) : (<div className="space-y-6 py-2">
                  
                  {/* Visual Header confirmation bar */}
                  <div className="flex items-center space-x-4 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl">
                    <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center flex-shrink-0 border border-emerald-500/30">
                      <CheckCircle className="w-6 h-6 animate-pulse"/>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-sans leading-tight">
                        {mailSent ? 'Systems Demo Request Sent' : 'Demo Request Prepared'}
                      </h3>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Ticket ID: {referenceId || 'ZAN-719502'}</p>
                    </div>
                  </div>

                  {/* High Fidelity AI Email Box preview */}
                  <div className="bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden shadow-lg">
                    {/* Fake Email Header */}
                    <div className="bg-slate-900 px-5 py-3.5 border-b border-slate-850 flex items-center justify-between text-[11px] text-slate-450 font-mono">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3.5 h-3.5 text-emerald-400"/>
                        <span>AI Automated Confirmation Message</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{new Date().toLocaleDateString()}</span>
                    </div>

                    <div className="p-5 font-sans text-xs space-y-4">
                      {/* From / To email attributes */}
                      <div className="space-y-1.5 border-b border-slate-900 pb-3 text-[11px] text-slate-400">
                        <div className="flex"><span className="w-16 font-mono text-slate-550">FROM:</span><span className="text-emerald-400 font-semibold">onboarding@zaneko.ai (Zaneko AI Onboarding)</span></div>
                        <div className="flex"><span className="w-16 font-mono text-slate-550">TO:</span><span className="text-slate-200">{email}</span></div>
                        <div className="flex"><span className="w-16 font-mono text-slate-550">SUBJECT:</span><span className="text-white font-bold">Scheduled: Zaneko.ai Systems Underwriting Demo</span></div>
                      </div>

                      {/* AI-Generated text output parsed neatly */}
                      <div className="text-slate-300 leading-relaxed max-h-[160px] overflow-y-auto whitespace-pre-wrap font-sans space-y-4 scrollbar-thin scrollbar-thumb-slate-850 p-2 bg-slate-900/25 rounded-lg border border-slate-900">
                        {aiEmailBody}
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Alert Status representing email transmission */}
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs space-y-2 font-sans">
                    <p className="text-[11px] text-emerald-450 font-semibold font-mono uppercase tracking-widest flex items-center space-x-1">
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-1"/>
                      <span>SMTP Transaction Status</span>
                    </p>
                    <p className="text-slate-350">
                      Hi <span className="font-semibold text-white">{name}</span>, your request for <span className="font-semibold text-white">{bank}</span> was {mailSent ? 'emailed' : 'prepared'}.
                    </p>
                    <p className="text-slate-450 text-xs leading-normal">
                      {transportMessage}
                    </p>
                    <div className="flex items-center space-x-2 bg-emerald-500/5 text-emerald-400 p-2.5 rounded-lg border border-emerald-500/10 text-[10px] font-mono mt-1">
                      <Clock className="w-3.5 h-3.5"/>
                      <span>{mailSent ? 'Confirmation sent to' : 'Delivery not confirmed for'} <b className="text-white ml-1">{email}</b></span>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button onClick={() => {
                    onClose();
                    resetForm();
                }} className="px-6 py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors">
                      Dismiss View
                    </button>
                  </div>
                </div>)}
            </motion.div>
          </div>
        </div>)}
    </AnimatePresence>);
}
