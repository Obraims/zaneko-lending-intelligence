import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { apiRequest } from '../lib/api';
import { X, User, Settings, Cpu, Database, Sliders, Check, Key, Building, Activity } from 'lucide-react';
export default function SettingsModal({ isOpen, onClose, initialTab = 'profile', user, onUpdateWorkspace }) {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [saving, setSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);
    // Profile Form States (persisted locally)
    const [profileName, setProfileName] = useState(() => localStorage.getItem('zaneko_profile_name') || 'Steve Obraims');
    const [profileRole, setProfileRole] = useState(() => localStorage.getItem('zaneko_profile_role') || 'Senior Risk Control Officer');
    const [profileId, setProfileId] = useState(() => localStorage.getItem('zaneko_profile_id') || 'ZNK-OFFICER-7437');
    const [profilePhone, setProfilePhone] = useState(() => localStorage.getItem('zaneko_profile_phone') || '+254 743 717285');
    const [profileSacco, setProfileSacco] = useState(() => localStorage.getItem('zaneko_profile_sacco') || (user?.workspace || 'Zaneko Sacco'));
    const [saccoRegion, setSaccoRegion] = useState(() => localStorage.getItem('zaneko_sacco_region') || 'Nairobi County HQ');
    const [approvalLimit, setApprovalLimit] = useState(() => localStorage.getItem('zaneko_approval_limit') || '1,750,000');
    // Gating Controls States (persisted locally, referenced across app)
    const [loanMultiplier, setLoanMultiplier] = useState(() => localStorage.getItem('zaneko_max_multiplier') || '3.00');
    const [salaryRuleStrictness, setSalaryRuleStrictness] = useState(() => localStorage.getItem('zaneko_salary_strictness') || 'strict');
    const [autoSmsNotify, setAutoSmsNotify] = useState(() => localStorage.getItem('zaneko_auto_sms') === 'true');
    const [modelWeightDebt, setModelWeightDebt] = useState(() => Number(localStorage.getItem('zaneko_weight_debt') || '40'));
    const [modelWeightDeposit, setModelWeightDeposit] = useState(() => Number(localStorage.getItem('zaneko_weight_deposit') || '60'));
    // Gate Severity Level States
    const [multiplierSeverity, setMultiplierSeverity] = useState(() => localStorage.getItem('zaneko_multiplier_severity') || 'block');
    const [salarySeverity, setSalarySeverity] = useState(() => localStorage.getItem('zaneko_salary_severity') || 'critical');
    const [guarantorSeverity, setGuarantorSeverity] = useState(() => localStorage.getItem('zaneko_guarantor_severity') || 'block');
    // Gateway Simulation States
    const [mockAtUser, setMockAtUser] = useState(() => localStorage.getItem('zaneko_mock_at_user') || '');
    const [mockAtKey, setMockAtKey] = useState(() => localStorage.getItem('zaneko_mock_at_key') || '');
    const [mockTwilioSid, setMockTwilioSid] = useState(() => localStorage.getItem('zaneko_mock_twilio_sid') || '');
    const [mockSmtpHost, setMockSmtpHost] = useState(() => localStorage.getItem('zaneko_mock_smtp_host') || '');
    // Real Gateway Presence States (from Backend Telemetry)
    const [gatewayStatus, setGatewayStatus] = useState({
        africastalkingSet: false,
        twilioSet: false,
        smtpSet: false
    });
    // Fetch real credentials information from our secure backend environment telemetry
    useEffect(() => {
        if (isOpen) {
            apiRequest('/gateway-status')
                .then(data => {
                setGatewayStatus({
                    africastalkingSet: !!data.africastalkingSet,
                    twilioSet: !!data.twilioSet,
                    smtpSet: !!data.smtpSet
                });
            })
                .catch(err => {
                console.warn('Failed to retrieve credential server telemetries:', err);
            });
        }
    }, [isOpen]);
    // Handle active tab defaults update on manual open shifts
    useEffect(() => {
        if (isOpen) {
            setActiveTab(initialTab);
        }
    }, [isOpen, initialTab]);
    const handleSaveSettings = (e) => {
        e.preventDefault();
        setSaving(true);
        setSaveSuccess(false);
        // Save Profile Configuration to local storage
        localStorage.setItem('zaneko_profile_name', profileName);
        localStorage.setItem('zaneko_profile_role', profileRole);
        localStorage.setItem('zaneko_profile_id', profileId);
        localStorage.setItem('zaneko_profile_phone', profilePhone);
        localStorage.setItem('zaneko_profile_sacco', profileSacco);
        localStorage.setItem('zaneko_sacco_region', saccoRegion);
        localStorage.setItem('zaneko_approval_limit', approvalLimit);
        // Save Gating Controls to local storage
        localStorage.setItem('zaneko_max_multiplier', loanMultiplier);
        localStorage.setItem('zaneko_salary_strictness', salaryRuleStrictness);
        localStorage.setItem('zaneko_auto_sms', autoSmsNotify ? 'true' : 'false');
        localStorage.setItem('zaneko_weight_debt', modelWeightDebt.toString());
        localStorage.setItem('zaneko_weight_deposit', modelWeightDeposit.toString());
        // Save Gating Severity Levels
        localStorage.setItem('zaneko_multiplier_severity', multiplierSeverity);
        localStorage.setItem('zaneko_salary_severity', salarySeverity);
        localStorage.setItem('zaneko_guarantor_severity', guarantorSeverity);
        // Save simulated credential keys to local storage
        localStorage.setItem('zaneko_mock_at_user', mockAtUser);
        localStorage.setItem('zaneko_mock_at_key', mockAtKey);
        localStorage.setItem('zaneko_mock_twilio_sid', mockTwilioSid);
        localStorage.setItem('zaneko_mock_smtp_host', mockSmtpHost);
        // Callback to reflect updated cooperative workspace globally if applicable
        if (onUpdateWorkspace && profileSacco) {
            onUpdateWorkspace(profileSacco);
        }
        // Dispatch global custom event for dynamic state updates in underwriting dashboard
        window.dispatchEvent(new Event('zaneko_settings_updated'));
        setTimeout(() => {
            setSaving(false);
            setSaveSuccess(true);
            // Let success state fade out
            setTimeout(() => setSaveSuccess(false), 3000);
        }, 1200);
    };
    if (!isOpen)
        return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-default" onClick={onClose} id="settings-modal-backdrop"/>

      {/* Main modal container */}
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }} className="relative w-full max-w-4xl h-[85vh] max-h-[720px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden z-50" id="settings-modal-box">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between flex-shrink-0 bg-slate-900">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
              <Settings className="w-5 h-5 animate-spin-slow"/>
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white tracking-tight">Systems & Profile Control Panel</h2>
              <p className="text-[11px] text-slate-400 font-sans">Configure localized Sacco credit models, administrative roles, and secure gateways.</p>
            </div>
          </div>
          
          <button onClick={onClose} className="p-1.5 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 hover:scale-105 transition-all cursor-pointer" id="settings-close-btn">
            <X className="w-4 h-4"/>
          </button>
        </div>

        {/* Modal Outer Layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Navigation Sidebar */}
          <div className="w-56 bg-slate-950/40 border-r border-slate-800/80 p-4 flex flex-col justify-between flex-shrink-0">
            <div className="space-y-1.5">
              <button type="button" onClick={() => setActiveTab('profile')} className={`w-full px-4 py-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center space-x-2.5 cursor-pointer ${activeTab === 'profile'
            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 text-left'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent text-left'}`} id="tab-btn-profile">
                <User className="w-4 h-4"/>
                <span>User Profile</span>
              </button>

              <button type="button" onClick={() => setActiveTab('settings')} className={`w-full px-4 py-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center space-x-2.5 cursor-pointer ${activeTab === 'settings'
            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 text-left'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent text-left'}`} id="tab-btn-settings">
                <Sliders className="w-4 h-4"/>
                <span>Credit Gating Rules</span>
              </button>

              <button type="button" onClick={() => setActiveTab('gateways')} className={`w-full px-4 py-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center space-x-2.5 cursor-pointer ${activeTab === 'gateways'
            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 text-left'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent text-left'}`} id="tab-btn-gateways">
                <Cpu className="w-4 h-4"/>
                <span>Communication Gates</span>
              </button>
            </div>

            {/* Regional Co-op Compliance Stamps */}
            <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl space-y-2">
              <div className="flex items-center space-x-1.5 text-emerald-400">
                <Database className="w-3.5 h-3.5"/>
                <span className="text-[10px] font-bold font-mono tracking-wider uppercase">SASRA Compliant</span>
              </div>
              <p className="text-[9px] text-slate-500 leading-relaxed font-sans">
                Lending parameters and KYC audit rails are strictly compliant with the Sacco Societies Regulatory Authority (SASRA) standards.
              </p>
            </div>
          </div>

          {/* Configuration and Edit forms content area */}
          <form onSubmit={handleSaveSettings} className="flex-1 flex flex-col justify-between overflow-hidden bg-slate-950/10">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Tab 1: User Profile Configuration */}
              {activeTab === 'profile' && (<div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
                  <div className="flex items-center space-x-4 p-5 bg-slate-900 border border-slate-800 rounded-2xl">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/20 flex items-center justify-center text-emerald-400 font-extrabold text-2xl font-mono shadow-inner shadow-emerald-500/5">
                      {profileName.split(' ').map(n => n[0]).join('').toUpperCase() || 'ZA'}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-tight">{profileName || 'Active Administrative Officer'}</h4>
                      <p className="text-xs text-blue-400 font-medium font-mono">{profileRole || 'Compliance Lead'}</p>
                      <div className="flex items-center space-x-1.5 mt-1.5 text-[10px] text-slate-500 font-mono">
                        <Building className="w-3 h-3"/>
                        <span>{profileSacco}</span>
                        <span>•</span>
                        <span>{profileId}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="p-name" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Full Officer Name</label>
                      <input id="p-name" type="text" value={profileName} onChange={(e) => setProfileName(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 px-3.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-sans" placeholder="e.g. Steve Obraims" required/>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="p-role" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Officer Designation / Title</label>
                      <input id="p-role" type="text" value={profileRole} onChange={(e) => setProfileRole(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 px-3.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-sans" placeholder="e.g. Senior Credit Risk Manager" required/>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="p-id" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Officer ID Code</label>
                      <input id="p-id" type="text" value={profileId} onChange={(e) => setProfileId(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 px-3.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono" placeholder="e.g. ZNK-ADM-7437" required/>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="p-phone" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Official Phone Number</label>
                      <input id="p-phone" type="text" value={profilePhone} onChange={(e) => setProfilePhone(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 px-3.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono" placeholder="e.g. +254 743 717285" required/>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="p-sacco" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Primary Sacco / Workspace</label>
                      <input id="p-sacco" type="text" value={profileSacco} onChange={(e) => setProfileSacco(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 px-3.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-sans" placeholder="e.g. Zaneko-Coop Sacco" required/>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="p-region" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Sacco Coverage Region</label>
                      <input id="p-region" type="text" value={saccoRegion} onChange={(e) => setSaccoRegion(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 px-3.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-sans" placeholder="e.g. Nairobi Regional HQ" required/>
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                      <label htmlFor="p-limit" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Authorized Underwriting Approval Limit (KES)</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-500 font-mono text-xs">KES</span>
                        <input id="p-limit" type="text" value={approvalLimit} onChange={(e) => setApprovalLimit(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono" placeholder="e.g. 1,500,000" required/>
                      </div>
                    </div>
                  </div>

                  {/* Active Officer Admin Stats */}
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono mb-3 flex items-center space-x-1">
                      <Activity className="w-3.5 h-3.5 text-blue-400"/>
                      <span>Live Session Statistics</span>
                    </h5>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-[#0c111d] border border-slate-800 rounded-xl text-center">
                        <span className="text-xs text-slate-500 font-sans block">Audited Applicants</span>
                        <span className="text-sm font-extrabold text-slate-200 font-mono mt-1 block">42 Cases</span>
                      </div>
                      <div className="p-3 bg-[#0c111d] border border-slate-800 rounded-xl text-center">
                        <span className="text-xs text-slate-500 font-sans block">Audit Gating Passes</span>
                        <span className="text-sm font-extrabold text-emerald-400 font-mono mt-1 block">94.3% %</span>
                      </div>
                      <div className="p-3 bg-[#0c111d] border border-slate-800 rounded-xl text-center">
                        <span className="text-xs text-slate-500 font-sans block">Sign-in Verification</span>
                        <span className="text-sm font-extrabold text-blue-400 font-mono mt-1 block">Secure OTP</span>
                      </div>
                    </div>
                  </div>
                </div>)}

              {/* Tab 2: Credit Gating Controls */}
              {activeTab === 'settings' && (<div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center space-x-2 text-indigo-400">
                      <Sliders className="w-4 h-4"/>
                      <h4 className="text-xs font-bold font-mono tracking-wider uppercase">Sacco Credit Model Boundaries</h4>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor="rule-multiplier" className="block text-[11px] font-bold text-slate-300 font-sans">
                          Max Savings Multiplier Gate Ratio
                        </label>
                        <span className="text-xs font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                          {loanMultiplier}x Deposits
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-sans">
                        Standard Sacco regulations cap maximum member borrowing at 3.00x values. Increase or scale this limits if custom high-net guaranteed schemes are enabled.
                      </p>
                      <input id="rule-multiplier" type="range" min="2.00" max="5.00" step="0.05" value={loanMultiplier} onChange={(e) => setLoanMultiplier(e.target.value)} className="w-full accent-blue-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"/>
                      <div className="flex justify-between text-[9px] text-slate-600 font-mono">
                        <span>2.00x (Strict)</span>
                        <span>3.00x (Regulatory Default)</span>
                        <span>5.00x (Aggressive)</span>
                      </div>
                    </div>

                    <hr className="border-slate-850"/>

                    {/* Salary strictness level */}
                    <div className="space-y-2">
                      <label htmlFor="safeguard-level" className="block text-[11px] font-bold text-slate-300 font-sans">
                        Kenya Employment Act (Sec 19) 1/3 Salary Safeguard Strictness
                      </label>
                      <p className="text-[10px] text-slate-500 font-sans">
                        Define compliance behaviors if deductions violate the mandatory 33.33% take-home pay wage floor rule.
                      </p>
                      <select id="safeguard-level" value={salaryRuleStrictness} onChange={(e) => setSalaryRuleStrictness(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-3 px-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-sans cursor-pointer">
                        <option value="strict">⚠️ Strict Compliance Block (Hard reject if &lt;33.33% limit)</option>
                        <option value="warning">🔍 Warning Alert (Allow manual co-op board override with ledger hashing)</option>
                        <option value="flexible">⚡ Soft Recommendation (Show margin indicator without blocking status)</option>
                      </select>
                    </div>

                    <hr className="border-slate-850"/>

                    {/* Compiler Gate Severity Levels */}
                    <div className="space-y-4">
                      <div>
                        <h5 className="text-[11px] font-bold text-indigo-400 font-mono uppercase tracking-wider">Compiler Gate Severity Levels</h5>
                        <p className="text-[10px] text-slate-500 font-sans mt-0.5">
                          Configure distinct compiler behaviors and alarm thresholds for each underwriting audit rule.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {/* Multiplier Gate Severity */}
                        <div className="space-y-1.5">
                          <label htmlFor="sev-multiplier" className="block text-[9.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                            Multiplier Gate
                          </label>
                          <select id="sev-multiplier" value={multiplierSeverity} onChange={(e) => setMultiplierSeverity(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-2 px-2 text-[10.5px] text-slate-200 focus:border-blue-500 focus:outline-none transition-all cursor-pointer font-sans">
                            <option value="warning">🔍 Warning</option>
                            <option value="critical">🚨 Critical</option>
                            <option value="block">🚫 Block</option>
                          </select>
                        </div>

                        {/* Salary Residual Gate Severity */}
                        <div className="space-y-1.5">
                          <label htmlFor="sev-salary" className="block text-[9.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                            Take-Home Gate
                          </label>
                          <select id="sev-salary" value={salarySeverity} onChange={(e) => setSalarySeverity(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-2 px-2 text-[10.5px] text-slate-200 focus:border-blue-500 focus:outline-none transition-all cursor-pointer font-sans">
                            <option value="warning">🔍 Warning</option>
                            <option value="critical">🚨 Critical</option>
                            <option value="block">🚫 Block</option>
                          </select>
                        </div>

                        {/* Guarantor Backup Gate Severity */}
                        <div className="space-y-1.5">
                          <label htmlFor="sev-guarantor" className="block text-[9.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                            Guarantor Pool Gate
                          </label>
                          <select id="sev-guarantor" value={guarantorSeverity} onChange={(e) => setGuarantorSeverity(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-2 px-2 text-[10.5px] text-slate-200 focus:border-blue-500 focus:outline-none transition-all cursor-pointer font-sans">
                            <option value="warning">🔍 Warning</option>
                            <option value="critical">🚨 Critical</option>
                            <option value="block">🚫 Block</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Risk Model Weight Distributions */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center space-x-2 text-indigo-400">
                      <Cpu className="w-4 h-4"/>
                      <h4 className="text-xs font-bold font-mono tracking-wider uppercase">Sacco Scout Core Model Balancing</h4>
                    </div>
                    <p className="text-[10px] text-slate-500 font-sans">
                      Balance risk vectors between internal cooperative savings status and background external credit bureau debt ratios.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-sans">
                          <span className="text-slate-400">Savings Factor weight</span>
                          <span className="font-mono text-emerald-400 font-bold">{modelWeightDeposit}%</span>
                        </div>
                        <input type="range" min="10" max="90" value={modelWeightDeposit} onChange={(e) => {
                const val = Number(e.target.value);
                setModelWeightDeposit(val);
                setModelWeightDebt(100 - val);
            }} className="w-full accent-emerald-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"/>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-sans">
                          <span className="text-slate-400">Debt ratio weight</span>
                          <span className="font-mono text-emerald-400 font-bold">{modelWeightDebt}%</span>
                        </div>
                        <input type="range" min="10" max="90" value={modelWeightDebt} onChange={(e) => {
                const val = Number(e.target.value);
                setModelWeightDebt(val);
                setModelWeightDeposit(100 - val);
            }} className="w-full accent-emerald-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"/>
                      </div>
                    </div>
                  </div>

                  {/* Automated notifications preferences toggle */}
                  <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-2xl">
                    <div className="space-y-0.5 pr-4">
                      <span className="text-xs font-bold text-white block">Automated Dispatch Gateway Trigger</span>
                      <span className="text-[10px] text-slate-500 font-sans block">
                        Instantly deploy live SMS notification containing credentials tokens or evaluation copies to officers/candidates on action.
                      </span>
                    </div>
                    <button type="button" onClick={() => setAutoSmsNotify(!autoSmsNotify)} className={`relative inline-flex h-6 w-11 p-1 rounded-full transition-all duration-300 cursor-pointer ${autoSmsNotify ? 'bg-emerald-500' : 'bg-slate-850'}`} id="toggle-auto-sms">
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-slate-950 transition-all duration-300 ${autoSmsNotify ? 'translate-x-5 bg-white' : 'translate-x-0 bg-slate-400'}`}/>
                    </button>
                  </div>
                </div>)}

              {/* Tab 3: Communication Gateways & Credentials */}
              {activeTab === 'gateways' && (<div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
                  {/* Real Gateway Indicators block */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <h4 className="text-xs font-bold font-mono text-slate-350 tracking-wider uppercase">Live Hosting Gateways</h4>
                    <p className="text-[10px] text-slate-500 font-sans">
                      These indicators indicate the active integration status of server-side background properties declared in your workspace's secure environment.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {/* Africa's Talking */}
                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-extrabold text-white font-sans uppercase">Africa's Talking</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${gatewayStatus.africastalkingSet ? 'bg-emerald-400 animate-pulse' : 'bg-slate-700'}`}/>
                        </div>
                        <p className="text-[9px] text-slate-500">Live Kenyan & regional SMS network dispatching core.</p>
                        <span className="text-[9px] font-mono text-blue-400 font-medium block">
                          {gatewayStatus.africastalkingSet ? '✓ ACTIVATED (.env)' : 'SIMULATION MOCKED'}
                        </span>
                      </div>

                      {/* Twilio */}
                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-extrabold text-white font-sans uppercase">Twilio SMS</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${gatewayStatus.twilioSet ? 'bg-emerald-400 animate-pulse' : 'bg-slate-700'}`}/>
                        </div>
                        <p className="text-[9px] text-slate-500">Global backup cellular gateway integration.</p>
                        <span className="text-[9px] font-mono text-blue-400 font-medium block">
                          {gatewayStatus.twilioSet ? '✓ ACTIVATED (.env)' : 'SIMULATION MOCKED'}
                        </span>
                      </div>

                      {/* SMTP Mailer */}
                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-extrabold text-white font-sans uppercase">SMTP Mail server</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${gatewayStatus.smtpSet ? 'bg-emerald-400 animate-pulse' : 'bg-slate-700'}`}/>
                        </div>
                        <p className="text-[9px] text-slate-500 font-sans">Secures email transmission of active OTP tokens.</p>
                        <span className="text-[9px] font-mono text-blue-400 font-medium block">
                          {gatewayStatus.smtpSet ? '✓ ACTIVATED (.env)' : 'SIMULATION MOCKED'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Sandbox Keys Custom Settings Panel */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center space-x-2 text-blue-400">
                      <Key className="w-4 h-4"/>
                      <h4 className="text-xs font-bold font-mono tracking-wider uppercase">Local Developer Sandbox simulation credentials</h4>
                    </div>
                    <p className="text-[10px] text-slate-500 font-sans">
                      Don't have your production environment variables set yet? Save mock parameters to your local browser storage below to explore the credential configuration lifecycle visually.
                    </p>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="m-atuser" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Africa's Talking User</label>
                          <input id="m-atuser" type="text" value={mockAtUser} onChange={(e) => setMockAtUser(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono" placeholder="e.g. sandbox / zanekousr"/>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="m-atkey" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Africa's Talking Secret Key</label>
                          <input id="m-atkey" type="password" value={mockAtKey} onChange={(e) => setMockAtKey(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono" placeholder="atsk_****************"/>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="m-twiliosid" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Twilio Account SID</label>
                          <input id="m-twiliosid" type="text" value={mockTwilioSid} onChange={(e) => setMockTwilioSid(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono" placeholder="AC********************************"/>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="m-smtp" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">SMTP Outgoing Host</label>
                          <input id="m-smtp" type="text" value={mockSmtpHost} onChange={(e) => setMockSmtpHost(e.target.value)} className="w-full bg-[#0c111d] border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono" placeholder="smtp.gmail.com"/>
                        </div>
                      </div>

                      <div className="p-3.5 bg-slate-950 border border-slate-850 rounded-xl flex items-start space-x-2.5">
                        <Building className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0"/>
                        <div className="text-[9.5px] text-slate-400 leading-relaxed font-sans">
                          <strong>Note about Production Credentials:</strong> Storing simulation keys here is only active in your browser. Correct live deployment parameters should be entered inside the <strong>Settings Menu</strong> of the AI Studio workspace by declaring matching keys outlined in <code>.env.example</code>.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>)}

            </div>

            {/* Save Buttons Footer */}
            <div className="px-6 py-4.5 border-t border-slate-800 bg-slate-900 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center space-x-2">
                <AnimatePresence>
                  {saveSuccess && (<motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="text-xs text-emerald-400 font-semibold font-sans flex items-center space-x-1.5">
                      <Check className="w-4 h-4"/>
                      <span>Cooperative rules & profiles saved successfully!</span>
                    </motion.div>)}
                </AnimatePresence>
              </div>

              <div className="flex items-center space-x-3">
                <button type="button" onClick={onClose} className="px-4.5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-900 text-slate-350 text-xs font-bold transition-all cursor-pointer font-sans">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-950 text-xs font-bold font-sans transition-all flex items-center space-x-1.5 shadow-lg shadow-blue-500/10 cursor-pointer disabled:opacity-50" id="settings-save-btn">
                  {saving ? (<span>Saving Rules...</span>) : (<>
                      <span>Apply Changes</span>
                    </>)}
                </button>
              </div>
            </div>
          </form>

        </div>
      </motion.div>
    </div>);
}
