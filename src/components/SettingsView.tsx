import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Shield, EyeOff, Trash2, Download, Upload, Bell, AlertTriangle, List, Check, Lock, ChevronRight, Moon, MessageSquare, Zap, RefreshCw, User, LogOut } from "lucide-react";
import { SafetyResources } from "./SafetyResources";
import { PortalPlusStore } from "./PortalPlusStore";
import { toast } from "sonner@2.0.3";

interface SettingsProps {
    onBack: () => void;
    onHideMode: () => void;
    onResetOnboarding: () => void;
    engine: any;
}

const CATEGORIES = [
  "Soft Start", "Translation", "Culture Compass", "Tiny Traditions", 
  "Two-Min Debrief", "Signals", "Appreciation", "Context", "Repair", "Lightness"
];

export const SettingsView: React.FC<SettingsProps> = ({ onBack, onHideMode, onResetOnboarding, engine }) => {
    const [showSafety, setShowSafety] = useState(false);
    const [showCategories, setShowCategories] = useState(false);
    const [showStore, setShowStore] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showWipeConfirm, setShowWipeConfirm] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (showSafety) return <SafetyResources onClose={() => setShowSafety(false)} />;
    if (showStore) return <PortalPlusStore onBack={() => setShowStore(false)} />;

    if (showProfile) {
        return (
            <div className="flex flex-col h-full px-5 pt-12 pb-24">
                <header className="flex items-center gap-4 mb-8">
                    <button onClick={() => setShowProfile(false)} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400">
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-xl font-serif text-stone-100 tracking-tight">Profile & Data</h1>
                </header>
                
                <div className="space-y-6">
                    <div className="flex flex-col items-center py-6">
                        <div className="w-20 h-20 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 border border-indigo-500/30">
                            <User size={40} />
                        </div>
                        <h2 className="text-xl font-medium text-stone-100">{localStorage.getItem('portal_userName') || 'Alex'}</h2>
                        <p className="text-stone-500 text-sm italic">Connected to {localStorage.getItem('portal_partnerName') || 'Partner'}</p>
                    </div>

                    <Section title="Data Portability">
                        <SettingItem 
                            icon={<Download size={18} />}
                            label="Export Data"
                            sub="Save all memories as a JSON file."
                            action={<Download size={16} />}
                            onClick={() => {
                                engine.exportData();
                                toast.success("Data exported successfully");
                            }}
                        />
                        <SettingItem 
                            icon={<Upload size={18} />}
                            label="Import Data"
                            sub="Restore from a previous export."
                            action={<Upload size={16} />}
                            onClick={() => fileInputRef.current?.click()}
                        />
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            className="hidden" 
                            accept=".json"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    const reader = new FileReader();
                                    reader.onload = (event) => {
                                        const success = engine.importData(event.target?.result as string);
                                        if (success) {
                                            toast.success("Data imported. Reloading...");
                                            setTimeout(() => window.location.reload(), 1500);
                                        } else {
                                            toast.error("Import failed. Invalid file.");
                                        }
                                    };
                                    reader.readAsText(file);
                                }
                            }}
                        />
                    </Section>

                    <Section title="Account Actions">
                        <SettingItem 
                            icon={<RefreshCw size={18} className="text-amber-500" />}
                            label="Reset Session"
                            sub="Restart onboarding but keep data."
                            onClick={() => {
                                onResetOnboarding();
                                toast.success("Returning to onboarding...");
                            }}
                        />
                        <SettingItem 
                            icon={<Trash2 size={18} className="text-rose-500" />}
                            label="Delete Account & Data"
                            sub="Irreversible. Wipe everything."
                            isDestructive
                            onClick={() => setShowWipeConfirm(true)}
                        />
                    </Section>
                </div>
            </div>
        )
    }

    if (showCategories) {
        return (
            <div className="flex flex-col h-full px-5 pt-12 pb-24">
                 <header className="flex items-center gap-4 mb-8">
                    <button onClick={() => setShowCategories(false)} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400">
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-xl font-serif text-stone-100 tracking-tight">Manage Categories</h1>
                </header>
                <div className="space-y-2">
                    {CATEGORIES.map(cat => (
                        <button 
                            key={cat}
                            onClick={() => engine.toggleCategory(cat)}
                            className="w-full flex items-center justify-between p-4 bg-stone-900 border border-white/5 rounded-xl hover:bg-stone-800"
                        >
                            <span className="text-stone-300">{cat}</span>
                            <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${engine.isCategoryEnabled(cat) ? "bg-indigo-500 border-indigo-500 text-white" : "border-stone-600"}`}>
                                {engine.isCategoryEnabled(cat) && <Check size={14} />}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    if (showNotifications) {
        return (
            <div className="flex flex-col h-full px-5 pt-12 pb-24">
                <header className="flex items-center gap-4 mb-8">
                    <button onClick={() => setShowNotifications(false)} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400">
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-xl font-serif text-stone-100 tracking-tight">Notification Controls</h1>
                </header>
                <div className="space-y-6">
                    <div className="p-4 rounded-xl bg-stone-900 border border-white/10">
                         <p className="text-sm text-stone-400 mb-4">
                             Notifications are private by default. They will show as "You have a Portal message".
                         </p>
                    </div>

                    <Section title="Alert Types">
                        <SettingItem 
                            icon={<Zap size={18} />}
                            label="Sparks"
                            sub="Daily prompts & responses."
                            action={<Toggle defaultOn />}
                        />
                        <SettingItem 
                            icon={<MessageSquare size={18} />}
                            label="Signals"
                            sub="Status updates from partner."
                            action={<Toggle defaultOn />}
                        />
                        <SettingItem 
                            icon={<RefreshCw size={18} />}
                            label="Repairs"
                            sub="Reset offers & requests."
                            action={<Toggle defaultOn />}
                        />
                    </Section>

                     <Section title="Privacy & Timing">
                        <SettingItem 
                            icon={<EyeOff size={18} />}
                            label="Content Preview"
                            sub="Show message text in alerts."
                            action={<Toggle />}
                        />
                        <SettingItem 
                            icon={<Moon size={18} />}
                            label="Quiet Hours"
                            sub="Mute between 10PM - 8AM."
                            action={<Toggle defaultOn />}
                        />
                    </Section>
                </div>
            </div>
        )
    }

    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="flex flex-col h-full px-5 pt-12 pb-24"
        >
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-stone-400">
                    <ArrowLeft size={20} />
                </button>
                <h1 className="text-xl font-serif text-stone-100 tracking-tight">
                    Settings
                </h1>
            </header>

            <div className="space-y-6">
                {/* Profile Control */}
                <Section title="Profile">
                    <SettingItem 
                        icon={<User size={18} />}
                        label="Profile & Data"
                        sub="Manage your identity and export history."
                        action={<ChevronRight size={16} className="text-stone-600" />}
                        onClick={() => setShowProfile(true)}
                    />
                </Section>

                {/* Content Control */}
                <Section title="Content">
                    <SettingItem 
                        icon={<List size={18} />}
                        label="Prompt Categories"
                        sub="Enable or disable specific topics."
                        action={<ChevronRight size={16} className="text-stone-600" />}
                        onClick={() => setShowCategories(true)}
                    />
                </Section>

                {/* Privacy Section */}
                <Section title="Privacy & Safety">
                    <SettingItem 
                        icon={<EyeOff size={18} />}
                        label="Hide Mode"
                        sub="Quickly conceal screen with neutral UI."
                        action={<button onClick={onHideMode} className="px-3 py-1.5 bg-stone-800 text-stone-300 text-xs font-medium rounded-lg border border-stone-700 hover:bg-stone-700">Test</button>}
                    />
                    <SettingItem 
                        icon={<Shield size={18} />}
                        label="Safety Resources"
                        sub="Hotlines and exit strategies."
                        action={<ChevronRight size={16} className="text-stone-600" />}
                        onClick={() => setShowSafety(true)}
                    />
                     <SettingItem 
                        icon={<Bell size={18} />}
                        label="Notifications"
                        sub="Manage alerts & quiet hours."
                        action={<ChevronRight size={16} className="text-stone-600" />}
                        onClick={() => setShowNotifications(true)}
                    />
                </Section>

                {/* Portal Plus Teaser */}
                <Section title="Portal Plus">
                    <div 
                        onClick={() => setShowStore(true)}
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="text-amber-400"><Lock size={18} /></div>
                            <div>
                                <div className="text-sm font-medium text-stone-200">Themes & Packs</div>
                                <div className="text-xs text-stone-500">Unlock expansion modules.</div>
                            </div>
                        </div>
                        <ChevronRight size={16} className="text-stone-600" />
                    </div>
                </Section>
            </div>

            {/* Wipe Data Confirmation Modal */}
            <AnimatePresence>
                {showWipeConfirm && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md"
                    >
                        <motion.div 
                            initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                            className="bg-stone-900 border border-rose-500/20 w-full max-w-sm rounded-2xl shadow-2xl p-6"
                        >
                            <div className="flex items-center gap-3 mb-4 text-rose-400">
                                <AlertTriangle size={24} />
                                <h3 className="font-medium text-lg">Delete Everything?</h3>
                            </div>
                            <p className="text-stone-400 text-sm mb-6">
                                This will permanently delete all your threads, charms, agreements, and settings. This action cannot be undone.
                            </p>
                            
                            <div className="space-y-3">
                                <button 
                                    onClick={() => {
                                        engine.wipeAllData();
                                        setShowWipeConfirm(false);
                                        window.location.reload();
                                    }}
                                    className="w-full py-3 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-500 transition-colors"
                                >
                                    Yes, Wipe My Data
                                </button>
                                <button 
                                    onClick={() => setShowWipeConfirm(false)}
                                    className="w-full py-3 text-stone-400 hover:text-stone-200 transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const Section = ({ title, children }: any) => (
    <div className="space-y-3">
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">{title}</h3>
        <div className="bg-stone-900/50 border border-white/5 rounded-xl overflow-hidden divide-y divide-white/5">
            {children}
        </div>
    </div>
);

const SettingItem = ({ icon, label, sub, action, isDestructive, onClick }: any) => (
    <div 
        onClick={onClick}
        className={`p-4 flex items-center justify-between hover:bg-white/5 transition-colors ${onClick ? "cursor-pointer" : ""}`}
    >
        <div className="flex items-center gap-4">
            <div className={`text-stone-400 ${isDestructive ? 'text-rose-500' : ''}`}>{icon}</div>
            <div>
                <div className={`text-sm font-medium ${isDestructive ? 'text-rose-500' : 'text-stone-200'}`}>{label}</div>
                <div className="text-xs text-stone-500">{sub}</div>
            </div>
        </div>
        <div>{action}</div>
    </div>
);

const Toggle = ({ defaultOn }: { defaultOn?: boolean }) => {
    const [isOn, setIsOn] = useState(defaultOn || false);
    return (
        <button 
            onClick={(e) => { e.stopPropagation(); setIsOn(!isOn); }}
            className={`w-10 h-6 rounded-full p-1 transition-colors ${isOn ? "bg-emerald-500" : "bg-stone-700"}`}
        >
            <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${isOn ? "translate-x-4" : "translate-x-0"}`} />
        </button>
    );
}
