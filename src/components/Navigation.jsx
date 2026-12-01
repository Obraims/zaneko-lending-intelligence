import React, { useState, useEffect } from 'react';
import logoUrl from '../assets/images/zaneko_logo_1780609764167.png';
import { Shield, UserCheck, Sparkles, Layers, TrendingUp, Wallet, HelpCircle, Bell, Settings, User, LogOut, ArrowRight, Check, CheckCheck, Trash2, AlertTriangle, Info, Smartphone } from 'lucide-react';
const NAV_ITEMS = [
    { id: 'architecture', title: 'Double Core Architecture', hash: '#architecture', icon: Shield },
    { id: 'case-studies', title: 'Case Study', hash: '#case-studies', icon: UserCheck },
    { id: 'dashboard-suite', title: 'Portal Demo', hash: '#dashboard-suite', icon: Sparkles },
    { id: 'workflows', title: 'Workflows', hash: '#workflows', icon: Layers },
    { id: 'calculator', title: 'ROI Calculator', hash: '#calculator', icon: TrendingUp },
    { id: 'pricing', title: 'Pricing Tiers', hash: '#pricing', icon: Wallet },
    { id: 'faq', title: 'FAQs & Insights', hash: '#faq', icon: HelpCircle },
];
export default function Navigation({ onRequestDemo, onSignIn, user, onLogout, collapsed, setCollapsed, onOpenSettings }) {
    const [activeItem, setActiveItem] = useState('dashboard-suite');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
    const [syncState, setSyncState] = useState('synced');
    // Load and statefully persist premium Sacco alert notifications
    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('zaneko_notifications');
        if (saved) {
            try {
                return JSON.parse(saved);
            }
            catch (e) {
                console.error("Failed to parse notifications", e);
            }
        }
        return [
            {
                id: 'notif-1',
                title: 'Multiplier Gate Checked',
                message: 'Applicant David Kimani (US-M-819) evaluated. Loan multiplier is within compliant credit thresholds.',
                time: 'Just now',
                type: 'success',
                read: false
            },
            {
                id: 'notif-2',
                title: 'Statutory 1/3 Limit Approved',
                message: 'Underwriter calculations confirm applicant payslips comply fully with Section 19 of the Kenya Employment Act.',
                time: '5 mins ago',
                type: 'info',
                read: false
            },
            {
                id: 'notif-3',
                title: 'Manual Overrides Saved',
                message: 'An authorized officer exception stamp has been registered under active credit guidelines.',
                time: '1 hour ago',
                type: 'warn',
                read: true
            },
            {
                id: 'notif-4',
                title: 'Cooperative Sync Established',
                message: 'All localized member shares portfolios and board parameters have successfully loaded.',
                time: '2 hours ago',
                type: 'success',
                read: true
            }
        ];
    });
    // Save changes to localStorage for continuity
    useEffect(() => {
        localStorage.setItem('zaneko_notifications', JSON.stringify(notifications));
    }, [notifications]);
    const unreadCount = notifications.filter(n => !n.read).length;
    const handleToggleRead = (id, e) => {
        e.stopPropagation();
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
    };
    const handleMarkAllAsRead = (e) => {
        e.stopPropagation();
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };
    const handleClearAll = (e) => {
        e.stopPropagation();
        setNotifications([]);
    };
    const handleRemoveNotification = (id, e) => {
        e.stopPropagation();
        setNotifications(prev => prev.filter(n => n.id !== id));
    };
    // Simulate premium user-triggered ingress webhook events
    const handleSimulateInboundNotif = (e) => {
        e.stopPropagation();
        const names = [
            "Wanjiku Mwangi", "Juma Omwamba", "Grace Kiprop", "Amina Hussein",
            "Patrick Kamau", "Mercy Chebet", "Ondieki Nyambura", "Faraji Swaleh"
        ];
        const types = ['info', 'success', 'warn', 'error'];
        const titles = [
            "Exception Logged Successfully",
            "Guarantor Pool Updated",
            "Bylaws Gate Compliant",
            "Underwriting Action Required",
            "Credit Policy Updated"
        ];
        const msgs = [
            `A manual policy exception has been logged for candidate ${names[Math.floor(Math.random() * names.length)]} under active guidelines.`,
            `New guarantor shares matching collateral requests have been fully validated.`,
            `All core threshold checkpoints have been satisfied for the candidate under active review.`,
            `The member savings multiplier limit has reached the threshold boundary for candidate.`,
            `The cooperative board administration has updated the active risk weightings.`
        ];
        const idx = Math.floor(Math.random() * titles.length);
        const newNotif = {
            id: `notif-${Date.now()}`,
            title: titles[idx],
            message: msgs[idx],
            time: 'Just now',
            type: types[idx % types.length],
            read: false
        };
        setNotifications(prev => [newNotif, ...prev]);
        // Set syncing state to simulate instant system engagement
        setSyncState('syncing');
        const tid = setTimeout(() => {
            setSyncState('synced');
        }, 2000);
        return () => clearTimeout(tid);
    };
    // Trigger a periodic automatic pulse animation to show real-time LOS/CRM synchronization activity
    useEffect(() => {
        let timeoutId;
        const interval = setInterval(() => {
            setSyncState('syncing');
            timeoutId = setTimeout(() => {
                setSyncState('synced');
            }, 2500);
        }, 16000); // Trigger every 16 seconds
        return () => {
            clearInterval(interval);
            if (timeoutId)
                clearTimeout(timeoutId);
        };
    }, []);
    const handleToggleSync = (e) => {
        e.stopPropagation();
        setSyncState((current) => {
            if (current === 'synced')
                return 'syncing';
            if (current === 'syncing')
                return 'disconnected';
            return 'synced';
        });
    };
    // Scroll listener to update active page title dynamically
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 120; // topbar + buffer offset
            for (const item of NAV_ITEMS) {
                const element = document.getElementById(item.hash.substring(1));
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveItem(item.id);
                        break;
                    }
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    const handleItemClick = (id, hash) => {
        setActiveItem(id);
        const element = document.getElementById(hash.substring(1));
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
    const getInitials = (email) => {
        if (!email)
            return 'ZA';
        const parts = email.split('@')[0].split(/[._-]/);
        if (parts.length > 1) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return email.slice(0, 2).toUpperCase();
    };
    const getUserName = (email) => {
        if (!email)
            return 'Risk Officer';
        const namePart = email.split('@')[0];
        return namePart.split(/[._-]/).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
    };
    const activeTitle = NAV_ITEMS.find(n => n.id === activeItem)?.title || 'Underwriting Portal';
    return (<>
      {/* 1. COLLAPSIBLE SIDEBAR: Dark background #0B1426 */}
      <aside className="fixed left-0 top-0 h-screen z-50 flex flex-col justify-between border-r border-slate-900 shadow-2xl transition-[width] ease-out select-none" style={{
            width: collapsed ? '60px' : '220px',
            backgroundColor: '#0B1426',
            transition: 'width 0.22s ease'
        }} id="sidebar-nav-container">
        <div className="flex flex-col flex-1 min-h-0">
          {/* Logo with rounded style as-is */}
          <div className="p-4 border-b border-slate-900/60 flex items-center justify-between h-[52px] relative overflow-visible">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-2'} truncate`} id="sidebar-logo-link">
              <div className="w-8 h-8 overflow-hidden rounded-lg flex items-center justify-center shadow-md shadow-emerald-500/10 border border-slate-700 bg-slate-950 flex-shrink-0">
                <img src={logoUrl} alt="Zaneko.ai Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer"/>
              </div>
              {!collapsed && (<div className="truncate pr-1">
                  <span className="font-sans text-base font-bold text-white tracking-tight">
                    Zaneko<span className="text-emerald-400 font-medium">.ai</span>
                  </span>
                  <span className="block text-[8px] text-slate-400 tracking-widest uppercase -mt-1 font-mono font-bold leading-none">
                    Lending Intelligence
                  </span>
                </div>)}
            </a>

            {/* Live Data Sync Indicator in Top Right corner of the sidebar */}
            {collapsed ? (<button type="button" onClick={handleToggleSync} className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full z-20 cursor-pointer border border-[#0B1426] focus:outline-none focus:ring-0 active:scale-90 transition-transform" style={{
                backgroundColor: syncState === 'synced' ? '#10b981' :
                    syncState === 'syncing' ? '#06b6d4' : '#ef4444',
                boxShadow: syncState === 'synced' ? '0 0 6px #10b981' :
                    syncState === 'syncing' ? '0 0 6px #06b6d4' : '0 0 6px #ef4444'
            }} title={`LOS/CRM: ${syncState === 'synced' ? 'Up to Date' :
                syncState === 'syncing' ? 'Syncing...' : 'Connection Lost'} (Click to toggle)`} id="collapsed-sync-indicator"/>) : (<button type="button" onClick={handleToggleSync} className="flex items-center space-x-1 px-1.5 py-0.5 rounded border text-[8px] font-mono font-bold tracking-wider uppercase transition-all duration-300 pointer-events-auto cursor-pointer flex-shrink-0 select-none outline-none focus:outline-none active:scale-95 animate-fade-in" style={{
                backgroundColor: syncState === 'synced' ? 'rgba(16, 185, 129, 0.12)' :
                    syncState === 'syncing' ? 'rgba(6, 182, 212, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                borderColor: syncState === 'synced' ? 'rgba(16, 185, 129, 0.35)' :
                    syncState === 'syncing' ? 'rgba(6, 182, 212, 0.35)' : 'rgba(239, 68, 68, 0.35)',
                color: syncState === 'synced' ? '#10b981' :
                    syncState === 'syncing' ? '#06b6d4' : '#ef4444'
            }} title="Real-time Sacco LOS & CRM sync status. Click to toggle between states manually." id="sidebar-sync-indicator">
                <span className={`w-1.5 h-1.5 rounded-full ${syncState === 'syncing' ? 'animate-pulse scale-105' : 'animate-pulse'}`} style={{
                backgroundColor: 'currentColor',
                boxShadow: '0 0 4px currentColor'
            }}/>
                <span className="whitespace-nowrap select-none font-bold text-[8px] tracking-tight">
                  {syncState === 'synced' ? 'Up to Date' :
                syncState === 'syncing' ? 'Syncing...' : 'Connection Lost'}
                </span>
              </button>)}
          </div>

          {/* Section heading (hidden when collapsed) */}
          {!collapsed && (<div className="px-4.5 pt-4 pb-1 text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest text-left">
              Operational Hub
            </div>)}

          {/* Nav Links Area */}
          <nav className="flex-1 py-2 space-y-1.5 px-3 overflow-y-auto custom-scrollbar">
            {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isCurrent = activeItem === item.id;
            return (<a key={item.id} href={item.hash} onClick={(e) => {
                    e.preventDefault();
                    handleItemClick(item.id, item.hash);
                }} title={collapsed ? item.title : undefined} className={`flex items-center rounded-lg p-2.5 transition-colors outline-none cursor-pointer ${collapsed ? 'justify-center' : 'space-x-3'}`} style={{
                    backgroundColor: isCurrent ? 'rgba(55,138,221,0.18)' : 'transparent',
                    color: isCurrent ? '#85B7EB' : 'rgba(255,255,255,0.5)',
                }} onMouseEnter={(e) => {
                    if (!isCurrent) {
                        e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.color = '#ffffff';
                    }
                }} onMouseLeave={(e) => {
                    if (!isCurrent) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                    }
                }} id={`nav-item-${item.id}`}>
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isCurrent ? 'text-[#85B7EB]' : 'text-slate-400'}`}/>
                  {!collapsed && (<span className="text-xs font-semibold tracking-wide font-sans">{item.title}</span>)}
                  {/* Badge only visible when expanded */}
                  {!collapsed && item.id === 'dashboard-suite' && (<span className="ml-auto text-[8px] font-mono bg-emerald-500/15 text-emerald-400 px-1 py-0.5 rounded font-extrabold tracking-widest scale-90">
                      LIVE
                    </span>)}
                </a>);
        })}
          </nav>
        </div>

        {/* Bottom profile chip - shrinks to initials only when collapsed */}
        <div className="p-3 border-t border-slate-900/60 bg-slate-950/20">
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-2.5'} overflow-hidden`}>
            {user ? (<div className="w-8.5 h-8.5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-lg shadow-emerald-500/10 border border-emerald-400/20">
                {getInitials(user.email)}
              </div>) : (<div className="w-8.5 h-8.5 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center font-bold text-xs flex-shrink-0">
                ZA
              </div>)}
            {!collapsed && user && (<div className="min-w-0 flex-1 text-left">
                <p className="text-xs font-bold text-white truncate leading-tight">
                  {getUserName(user.email)}
                </p>
                <p className="text-[10px] text-slate-400 truncate leading-none mt-1 uppercase font-mono tracking-wider">
                  {user.workspace || 'SYSTEM GUEST'}
                </p>
              </div>)}
          </div>
        </div>
      </aside>

      {/* 2. TOPBAR: White background, 52px tall, border-bottom 0.5px solid rgba(0,0,0,0.08) */}
      <header className="fixed right-0 top-0 h-[52px] z-40 bg-white flex items-center justify-between px-6 select-none shadow-sm transition-[left] ease-out" style={{
            left: collapsed ? '60px' : '220px',
            borderBottom: '0.5px solid rgba(0,0,0,0.08)',
            transition: 'left 0.22s ease'
        }} id="topbar-container">
        {/* Left Side: toggle button + current page title */}
        <div className="flex items-center">
          {/* Toggle Button: '☰' when expanded, '›' when collapsed */}
          <button type="button" onClick={() => setCollapsed(!collapsed)} className="mr-3 w-8 h-8 rounded-lg hover:bg-slate-100 border border-slate-200/60 flex items-center justify-center text-slate-700 hover:text-slate-950 transition-colors focus:outline-none text-base font-bold cursor-pointer" id="sidebar-toggle-btn" title={collapsed ? "Expand Side Menu" : "Collapse Side Menu"}>
            {collapsed ? '›' : '☰'}
          </button>
          
          {/* Current Page Title */}
          <span className="font-sans text-xs font-extrabold text-slate-800 tracking-wider uppercase font-mono ml-1">
            {activeTitle}
          </span>
        </div>

        {/* Right Side: Notification, Help, Profile Avatar Dropdown */}
        <div className="flex items-center space-x-3">
          {!user && onSignIn && (<button type="button" onClick={onSignIn} className="flex items-center rounded-lg border border-slate-200 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 transition-colors hover:bg-slate-100 sm:px-3">
              Sign in
            </button>)}

          {/* Quick Primary Call to Action Button */}
          <button type="button" onClick={onRequestDemo} className="hidden sm:flex items-center space-x-1.5 bg-emerald-500 hover:bg-[#34d399] text-slate-950 font-extrabold px-4 py-1.7 rounded-lg text-[10px] tracking-wider uppercase shadow-md shadow-emerald-500/10 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] mr-2 font-mono duration-150" id="topbar-cta-book-demo">
            <span>Book System Demo</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]"/>
          </button>
          {/* Interactive Notification Bell with Popover Dropdown */}
          <div className="relative">
            <button type="button" onClick={() => setNotifDropdownOpen(!notifDropdownOpen)} className="relative p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer outline-none focus:outline-none" id="topbar-notif-bell" title="System Notifications">
              <Bell className="w-4 h-4 text-slate-700"/>
              {unreadCount > 0 && (<span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-white animate-pulse"/>)}
            </button>

            {notifDropdownOpen && (<>
                {/* Transparent backdrop for dismissal on outside clicks */}
                <div className="fixed inset-0 z-40 bg-transparent cursor-default" onClick={() => setNotifDropdownOpen(false)}/>

                {/* Sacco Underwriting Real-time Notification Center */}
                <div className="absolute right-0 mt-3.5 w-92 bg-white border border-slate-200/90 shadow-2xl rounded-2xl py-3 z-50 text-slate-800 animate-in fade-in slide-in-from-top-2 duration-200 flex flex-col" id="notif-dropdown-panel">
                  {/* Header Title Bar */}
                  <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-950 uppercase tracking-wider font-mono">
                        System Notifications
                      </h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {unreadCount > 0 ? `${unreadCount} unread system logs` : 'All alerts cleared'}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      {notifications.length > 0 && (<>
                          <button type="button" onClick={handleMarkAllAsRead} className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-emerald-600 transition-colors cursor-pointer" title="Mark all as read" id="notif-mark-all-btn">
                            <CheckCheck className="w-3.5 h-3.5"/>
                          </button>
                          <button type="button" onClick={handleClearAll} className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-rose-600 transition-colors cursor-pointer" title="Clear all alerts" id="notif-clear-all-btn">
                            <Trash2 className="w-3.5 h-3.5"/>
                          </button>
                        </>)}
                    </div>
                  </div>

                  {/* Scrollable Notifications list body */}
                  <div className="max-h-[320px] overflow-y-auto divide-y divide-slate-50 custom-scrollbar">
                    {notifications.length === 0 ? (<div className="py-10 px-4 text-center">
                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-2 text-slate-400">
                          <Bell className="w-5 h-5"/>
                        </div>
                        <p className="text-xs font-bold text-slate-700">All caught up!</p>
                        <p className="text-[10px] text-slate-450 mt-1 max-w-[200px] mx-auto leading-relaxed">
                          No alerts in the spool queue. Trigger a simulated webhook below or process dossiers.
                        </p>
                      </div>) : (notifications.map((notif) => (<div key={notif.id} onClick={(e) => handleToggleRead(notif.id, e)} className={`p-3 text-left transition-all hover:bg-slate-50/80 cursor-pointer flex items-start space-x-3 relative ${!notif.read ? 'bg-emerald-50/15' : ''}`}>
                          {/* Unread circle badge indicator absolute to list */}
                          {!notif.read && (<span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-500"/>)}

                          {/* Left Margin Accent based on notification type */}
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${notif.type === 'success' ? 'bg-emerald-100 text-emerald-800' :
                    notif.type === 'warn' ? 'bg-amber-100 text-amber-800' :
                        notif.type === 'error' ? 'bg-rose-100 text-rose-800' :
                            'bg-sky-100 text-sky-850'} pl-0.5`}>
                            {notif.type === 'success' ? <Check className="w-4 h-4 font-bold"/> :
                    notif.type === 'warn' ? <AlertTriangle className="w-4 h-4"/> :
                        notif.type === 'error' ? <AlertTriangle className="w-4 h-4 text-rose-600"/> :
                            <Info className="w-4 h-4"/>}
                          </div>

                          {/* Text Body */}
                          <div className="flex-1 min-w-0 pr-2">
                            <div className="flex items-center justify-between">
                              <h5 className={`text-[11px] font-extrabold truncate ${notif.read ? 'text-slate-600' : 'text-slate-900'}`}>
                                {notif.title}
                              </h5>
                              <span className="text-[9px] text-slate-400 font-mono whitespace-nowrap ml-2">
                                {notif.time}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-0.5 leading-normal break-words">
                              {notif.message}
                            </p>
                          </div>

                          {/* Close Single Item Action button overlay */}
                          <button type="button" onClick={(e) => handleRemoveNotification(notif.id, e)} className="text-slate-350 hover:text-slate-500 p-0.5 rounded hover:bg-slate-200/50 transition-all self-center" title="Dismiss notification">
                            <Trash2 className="w-3 h-3"/>
                          </button>
                        </div>)))}
                  </div>

                  {/* Tray Footer: Trigger Simulated SMS / Ingress Application Block */}
                  <div className="p-3 border-t border-slate-100 bg-slate-50/70 rounded-b-2xl mt-auto">
                    <button type="button" onClick={handleSimulateInboundNotif} className="w-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 font-bold py-1.5 px-3 rounded-xl text-[10px] flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm active:scale-[0.98]" id="simulate-inbound-sms-btn">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-500"/>
                      <span>Simulate Inbound SMS Application</span>
                    </button>
                  </div>
                </div>
              </>)}
          </div>

          {/* Help Icon */}
          <div className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer" id="topbar-help-icon" title="Sacco Legal & Compliance Documentation" onClick={onRequestDemo}>
            <HelpCircle className="w-4 h-4"/>
          </div>

          <div className="h-4 w-[1px] bg-slate-200"/>

          {/* Avatar Dropdown */}
          <div className="relative">
            <button type="button" onClick={() => setDropdownOpen(!dropdownOpen)} className="w-8 h-8 rounded-full bg-slate-950 hover:bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center font-bold text-xs cursor-pointer transition-all active:scale-95 shadow-sm" id="topbar-profile-dropdown-btn">
              {user ? getInitials(user.email) : 'ZA'}
            </button>

            {dropdownOpen && (<>
                {/* Transparent backdrop overlay to support outside click closing */}
                <div className="fixed inset-0 z-40 bg-transparent cursor-default" onClick={() => setDropdownOpen(false)}/>

                {/* Dropdown Menu block */}
                <div className="absolute right-0 mt-2.5 w-52 bg-white border border-slate-200 shadow-xl rounded-xl py-1.5 z-50 text-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-2 border-b border-slate-100 text-left">
                    <p className="text-xs font-extrabold text-slate-900 truncate">
                      {user ? getUserName(user.email) : 'Administrator'}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate mt-0.5 font-mono">
                      {user ? user.email : 'system@zaneko.ai'}
                    </p>
                  </div>
                  
                  <button type="button" onClick={() => { setDropdownOpen(false); if (onOpenSettings) {
            onOpenSettings('profile');
        } }} className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors flex items-center space-x-2 cursor-pointer">
                    <User className="w-3.5 h-3.5 text-slate-400"/>
                    <span>View Profile</span>
                  </button>

                  <button type="button" onClick={() => { setDropdownOpen(false); if (onOpenSettings) {
            onOpenSettings('settings');
        } }} className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors flex items-center space-x-2 cursor-pointer">
                    <Settings className="w-3.5 h-3.5 text-slate-400"/>
                    <span>System Settings</span>
                  </button>

                  <hr className="my-1.5 border-slate-100"/>

                  <button type="button" onClick={() => { setDropdownOpen(false); onLogout(); }} className="w-full text-left px-4 py-2 text-xs text-red-650 hover:bg-red-50 transition-colors flex items-center space-x-2 font-bold" id="topbar-dropdown-signout">
                    <LogOut className="w-3.5 h-3.5 text-red-500"/>
                    <span>Sign out</span>
                  </button>
                </div>
              </>)}
          </div>
        </div>
      </header>
    </>);
}
