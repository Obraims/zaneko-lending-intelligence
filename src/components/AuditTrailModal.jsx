import React, { useState } from 'react';
import { X, Shield, Clock, Cpu, Search, Filter, AlertCircle, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
export default function AuditTrailModal({ isOpen, onClose, logs }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const filteredLogs = logs.filter((log) => {
        const matchesSearch = log.policyHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = statusFilter === 'all' || log.status === statusFilter;
        return matchesSearch && matchesFilter;
    });
    const getStatusColor = (status) => {
        switch (status) {
            case 'SUCCESS':
                return 'text-emerald-450 bg-emerald-500/10 border-emerald-500/20';
            case 'WARNING':
                return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
            case 'CRITICAL_HOLD':
                return 'text-rose-450 bg-rose-500/10 border-rose-500/20';
            case 'SYSTEM_INIT':
                return 'text-[#00d4ff] bg-cyan-500/10 border-cyan-500/20';
        }
    };
    return (<AnimatePresence>
      {isOpen && (<div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm"/>

          <div className="flex items-center justify-center min-h-screen p-4 md:p-6 relative z-10">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }} transition={{ type: 'spring', duration: 0.4 }} className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl p-6 lg:p-8 shadow-2xl overflow-hidden text-left" id="audit-trail-modal-container">
              {/* Top Accent Strip with dual color representing security & tech */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-[#00d4ff]"/>

              {/* Hex background grid aesthetic */}
              <div className="absolute inset-0 hex-grid-bg opacity-[0.03] pointer-events-none"/>

              {/* Close Button */}
              <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-950 border border-slate-805 p-1.5 rounded-lg transition-colors focus:outline-none" id="audit-close-btn">
                <X className="w-4 h-4"/>
              </button>

              <div className="space-y-6 relative z-10 flex flex-col h-full max-h-[80vh]">
                {/* Header Section */}
                <div>
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase font-mono tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
                    <Shield className="w-3 h-3 text-emerald-400"/>
                    <span>Immutable Ledger System • Cryptographic</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight font-sans">
                    Sandbox Policy Compiler Audit Ledger
                  </h3>
                  <p className="text-slate-350 text-xs mt-1 font-sans">
                    Real-time verification log monitoring of declarative compilers, parameter math constraints checking, and user actions performed in your sandbox workspace environment.
                  </p>
                </div>

                {/* Filters Row */}
                <div className="grid sm:grid-cols-12 gap-3 pb-3 border-b border-white/5">
                  <div className="relative sm:col-span-8">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500"/>
                    <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search by hash, action details, transaction id..." className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors font-sans"/>
                  </div>

                  <div className="relative sm:col-span-4 flex items-center bg-slate-950 border border-slate-800 rounded-xl px-2">
                    <Filter className="w-3.5 h-3.5 text-slate-500 mr-2 flex-shrink-0"/>
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full bg-transparent text-slate-300 text-xs py-2 focus:outline-none focus:ring-0 select-custom border-none cursor-pointer">
                      <option value="all" className="bg-slate-900">All Live States</option>
                      <option value="SUCCESS" className="bg-slate-900 text-emerald-400">SUCCESS</option>
                      <option value="WARNING" className="bg-slate-900 text-amber-400">WARNING</option>
                      <option value="CRITICAL_HOLD" className="bg-slate-900 text-rose-450">CRITICAL HOLD</option>
                      <option value="SYSTEM_INIT" className="bg-slate-900 text-cyan-400">SYSTEM INIT</option>
                    </select>
                  </div>
                </div>

                {/* Audit Grid/List */}
                <div className="flex-1 overflow-y-auto pr-1 space-y-3 min-h-[300px] scrollbar-thin scrollbar-thumb-slate-800">
                  <AnimatePresence initial={false}>
                    {filteredLogs.length > 0 ? (filteredLogs.map((log) => (<motion.div key={log.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.2 }} className="bg-slate-950/70 border border-white/5 hover:border-slate-800 p-4 rounded-xl space-y-3 transition-colors relative">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-[9px] text-[#4a6a88] bg-slate-900 px-2 py-0.5 rounded border border-white/5 font-bold uppercase">
                                {log.id}
                              </span>
                              <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getStatusColor(log.status)}`}>
                                {log.status}
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-3 text-[10px] text-slate-500 font-mono">
                              <div className="flex items-center space-x-1">
                                <Clock className="w-3.5 h-3.5 text-slate-500"/>
                                <span>{log.timestamp}</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-12 gap-2 text-xs">
                            <div className="md:col-span-8 space-y-1">
                              <p className="text-white font-bold leading-snug font-sans flex items-center">
                                <Cpu className="w-3.5 h-3.5 text-emerald-400 mr-2 flex-shrink-0"/>
                                {log.action}
                              </p>
                              <p className="text-slate-400 text-[11px] leading-relaxed pl-5 font-sans">
                                {log.details}
                              </p>
                            </div>
                            
                            <div className="md:col-span-4 bg-[#08142a]/30 border border-white/5 rounded-lg p-2.5 space-y-1 font-mono text-[10px]">
                              <div className="flex justify-between">
                                <span className="text-slate-500 uppercase font-bold text-[9px]">Policy Hash</span>
                                <span className="text-emerald-300 font-semibold cursor-copy select-all" title="Click to copy hash">
                                  {log.policyHash}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500 uppercase font-bold text-[9px]">Operator</span>
                                <span className="text-slate-300">{log.user}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500 uppercase font-bold text-[9px]">Enforcement Workspace</span>
                                <span className="text-slate-300">{log.workspace}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>))) : (<div className="flex flex-col items-center justify-center py-12 text-center text-slate-500 space-y-2">
                        <AlertCircle className="w-8 h-8 text-slate-600 animate-pulse"/>
                        <p className="text-sm font-semibold text-slate-400">No live audit records found</p>
                        <p className="text-xs text-slate-500">Try adjusting your search criteria or changing the filters above.</p>
                      </div>)}
                  </AnimatePresence>
                </div>

                {/* Ledger Status Footer */}
                <div className="bg-[#020810]/60 border border-white/5 p-4 rounded-xl flex flex-wrap items-center justify-between text-xs font-mono gap-3">
                  <div className="flex items-center space-x-2 text-emerald-400 text-[10px]">
                    <Database className="w-4 h-4 text-emerald-400 animate-pulse"/>
                    <span>LEDGER_CHAIN: SYNCED_OK</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-300">BLOCK_HEIGHT: #7,192</span>
                  </div>
                  <div className="text-[9px] text-[#4a6a88]">
                    Validated cryptography prevents historical tampering or retrofitting.
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button onClick={onClose} className="px-6 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors">
                    Close Audit Ledger
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>)}
    </AnimatePresence>);
}
