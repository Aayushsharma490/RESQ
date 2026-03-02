import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle, Info, RotateCcw, X } from 'lucide-react';

const DrillStepAnimation = ({ type }) => {
    switch (type) {
        case 'shake-screen':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl border-2 border-orange-500/30 flex flex-col items-center justify-center overflow-hidden relative">
                    <motion.div
                        animate={{ x: [-5, 5, -5, 5, 0], y: [-2, 2, -2, 2, 0] }}
                        transition={{ repeat: Infinity, duration: 0.15 }}
                        className="w-full h-full flex items-center justify-center p-8"
                    >
                        <div className="w-full h-full border-b-2 border-slate-800 relative">
                            {/* Simplified Room Sketch */}
                            <div className="absolute bottom-0 left-10 w-24 h-24 border-t-2 border-x-2 border-slate-700 rounded-t-lg" />
                            <div className="absolute bottom-10 left-40 w-12 h-12 bg-slate-900 border-2 border-slate-700" />
                        </div>
                    </motion.div>
                    {/* Debris particles */}
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 200, opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
                            className="absolute w-1 h-1 bg-slate-400 rounded-full"
                            style={{ left: `${15 + i * 15}%` }}
                        />
                    ))}
                    <div className="absolute top-4 left-4 text-orange-500 font-black text-xs tracking-tighter bg-orange-500/10 px-2 py-1 rounded">SIMULATED SHAKING</div>
                </div>
            );
        case 'hide-under':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl flex items-center justify-center relative overflow-hidden">
                    {/* Table */}
                    <div className="absolute bottom-8 w-40 h-24 border-t-8 border-x-4 border-slate-500 rounded-t-lg z-20" />
                    {/* Floor */}
                    <div className="absolute bottom-0 w-full h-8 bg-slate-900" />
                    {/* Person Silhouette */}
                    <motion.div
                        initial={{ x: -100, y: 0, opacity: 0 }}
                        animate={{ x: -10, y: 15, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="w-16 h-16 bg-blue-600 rounded-full z-10 flex flex-col items-center pt-2"
                    >
                        <div className="w-8 h-2 bg-blue-400 rounded-full mb-1" />
                        <div className="w-12 h-8 bg-blue-500 rounded-t-xl" />
                    </motion.div>
                </div>
            );
        case 'hold-tight':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl flex items-center justify-center relative">
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 h-2 border-b-4 border-slate-500" />
                    <div className="absolute bottom-8 left-1/2 -translate-x-20 w-3 h-20 bg-slate-600" />
                    <motion.div
                        animate={{ x: [-2, 2, -2] }}
                        transition={{ repeat: Infinity, duration: 0.2 }}
                        className="absolute bottom-10 left-1/2 -translate-x-16 w-12 h-12 bg-blue-500 rounded-full border-2 border-blue-400"
                    />
                </div>
            );
        case 'exit-slowly':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl relative overflow-hidden flex items-center">
                    <div className="absolute right-0 h-full w-24 bg-green-500/20 border-l border-green-500/50 flex items-center justify-center">
                        <div className="text-green-500 font-bold text-[10px] rotate-90">EXIT</div>
                    </div>
                    <motion.div
                        animate={{ x: [0, 200] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                        className="w-10 h-20 flex flex-col items-center"
                    >
                        <div className="w-8 h-8 bg-blue-500 rounded-full" />
                        <div className="w-6 h-12 bg-blue-600 rounded-t-xl" />
                    </motion.div>
                </div>
            );
        case 'crawl-low':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl relative overflow-hidden">
                    {/* Smoke Clouds */}
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{ x: [-10, 10, -10], opacity: [0.6, 0.8, 0.6] }}
                            transition={{ repeat: Infinity, duration: 4, delay: i }}
                            className="absolute top-0 h-24 w-40 bg-slate-700/40 rounded-full blur-2xl"
                            style={{ left: `${i * 20 - 10}%`, top: `${-10 + i * 5}%` }}
                        />
                    ))}
                    {/* Person Crawling */}
                    <motion.div
                        animate={{ x: [-50, 400], y: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                        className="absolute bottom-4 flex flex-row items-end gap-1"
                    >
                        <div className="w-14 h-6 bg-blue-600 rounded-full" />
                        <div className="w-6 h-6 bg-blue-500 rounded-full -mb-1" />
                    </motion.div>
                </div>
            );
        case 'touch-door':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl flex items-center justify-center relative">
                    <div className="w-24 h-40 border-4 border-slate-700 bg-slate-900 rounded-t-lg relative">
                        <div className="absolute top-1/2 right-2 w-3 h-3 bg-slate-500 rounded-full" />
                        <motion.div
                            animate={{ x: [40, 0, 40] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute top-1/2 right-[-20px] w-10 h-4 bg-blue-500 rounded-full blur-[1px]"
                        />
                    </div>
                    <div className="absolute top-4 right-4 bg-red-500/20 px-2 py-1 rounded border border-red-500/30">
                        <div className="text-red-500 font-black text-[10px]">HEAT ZONE</div>
                    </div>
                </div>
            );
        case 'stop-drop-roll':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl flex flex-col items-center justify-center">
                    <motion.div
                        animate={{
                            rotate: [0, 360],
                            x: [-100, 100, -100]
                        }}
                        transition={{
                            rotate: { repeat: Infinity, duration: 0.8, ease: "linear" },
                            x: { repeat: Infinity, duration: 4, ease: "easeInOut" }
                        }}
                        className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center relative"
                    >
                        <div className="w-full h-full border-2 border-white/20 rounded-xl" />
                        {/* Sparkles/Roll indicator */}
                        <div className="absolute top-0 w-full h-2 bg-slate-100/30 rounded-full" />
                    </motion.div>
                    <div className="mt-8 flex gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <div className="text-green-500 font-bold text-xs uppercase">Smothering Flames</div>
                    </div>
                </div>
            );
        case 'deploy-high':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl flex flex-col items-center justify-end p-4 relative overflow-hidden">
                    {/* Tower */}
                    <div className="w-6 h-32 bg-slate-800 border-x-2 border-t-2 border-slate-700 relative z-10">
                        <div className="absolute top-0 w-full h-8 bg-slate-700/50" />
                    </div>
                    {/* Node */}
                    <motion.div
                        initial={{ y: 200 }}
                        animate={{ y: -110 }}
                        transition={{ duration: 1.5, type: 'spring' }}
                        className="w-10 h-10 bg-blue-500 rounded-xl border-2 border-white z-20 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                    >
                        <div className="text-white font-bold text-[8px]">SOS</div>
                    </motion.div>
                    {/* Signal Waves */}
                    <motion.div
                        animate={{ scale: [1, 3], opacity: [0.5, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute top-[40px] w-20 h-20 border-2 border-blue-500 rounded-full"
                    />
                </div>
            );
        case 'form-triangle':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl relative flex items-center justify-center">
                    <svg className="absolute w-full h-full z-10">
                        <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, repeat: Infinity }}
                            d="M 120,40 L 220,140 L 40,140 Z"
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="2"
                            strokeDasharray="5,5"
                        />
                    </svg>
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 w-8 h-8 bg-blue-500 rounded-lg" />
                    <div className="absolute bottom-6 left-12 w-8 h-8 bg-blue-600 rounded-lg" />
                    <div className="absolute bottom-6 right-12 w-8 h-8 bg-blue-600 rounded-lg" />
                </div>
            );
        case 'pulse-green':
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl flex items-center justify-center relative">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], backgroundColor: ['#22c55e', '#4ade80', '#22c55e'] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="w-20 h-20 rounded-full flex items-center justify-center z-20 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                    >
                        <div className="text-white font-black">100%</div>
                    </motion.div>
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
                            transition={{ repeat: Infinity, duration: 2, delay: i * 0.6 }}
                            className="absolute w-20 h-20 border-4 border-green-500 rounded-full"
                        />
                    ))}
                </div>
            );
        default:
            return (
                <div className="w-full h-48 bg-slate-950 rounded-2xl flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                </div>
            );
    }
};

export const DrillGuide = ({ drill, onClose }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [completed, setCompleted] = useState(false);

    const step = drill.steps[currentStep];
    const progress = ((currentStep + 1) / drill.steps.length) * 100;

    const handleNext = () => {
        if (currentStep < drill.steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            setCompleted(true);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    if (completed) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900 rounded-3xl p-8 border border-slate-800 text-center max-w-2xl mx-auto shadow-2xl shadow-blue-500/10"
            >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Drill Completed!</h2>
                <p className="text-slate-400 mb-8">You have successfully mastered the "{drill.title}" protocol. Regular practice saves lives.</p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => { setCompleted(false); setCurrentStep(0); }}
                        className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold flex items-center gap-2 transition-all"
                    >
                        <RotateCcw className="w-5 h-5" /> Repeat Drill
                    </button>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all"
                    >
                        Finish Training
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <button onClick={onClose} className="text-slate-400 hover:text-white flex items-center gap-2 font-bold transition-colors">
                    <X className="w-5 h-5" /> Exit Drill
                </button>
                <div className="text-right">
                    <span className="text-blue-500 font-mono font-bold">{Math.round(progress)}% MASTERY</span>
                </div>
            </div>

            <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[500px]">
                {/* Visual Animation Side */}
                <div className="w-full md:w-1/2 bg-slate-950 p-8 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-800">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="h-full flex flex-col justify-center"
                        >
                            <div className="mb-8 text-xs font-black tracking-widest text-blue-500 uppercase">Interactive Simulation</div>
                            <DrillStepAnimation type={step.animation} />
                            <div className="mt-8 flex gap-3 text-slate-500 text-sm italic">
                                <Info className="w-4 h-4 text-blue-500 shrink-0" />
                                <span>Observe the animation to understand the physical movements required.</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2 p-10 flex flex-col">
                    <div className="flex-1">
                        <header className="mb-8">
                            <span className="text-slate-500 font-mono text-sm">STEP 0{currentStep + 1} / 0{drill.steps.length}</span>
                            <h2 className="text-4xl font-black text-white mt-1 uppercase tracking-tight">{step.title}</h2>
                        </header>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <p className="text-xl text-slate-300 leading-relaxed font-medium">
                                    {step.description}
                                </p>

                                <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 rounded-r-xl">
                                    <h4 className="text-blue-400 font-black text-xs uppercase mb-1">PRO TIP</h4>
                                    <p className="text-slate-300 text-sm">{step.tip}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="mt-12 flex justify-between items-center pt-8 border-t border-slate-800/50">
                        <button
                            onClick={handlePrev}
                            disabled={currentStep === 0}
                            className="p-4 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-2xl transition-all"
                        >
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="flex-1 ml-4 bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-lg shadow-blue-500/20"
                        >
                            {currentStep === drill.steps.length - 1 ? 'COMPLETE DRILL' : 'NEXT STEP'}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Progress Track */}
            <div className="mt-8 flex gap-2">
                {drill.steps.map((s, i) => (
                    <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= currentStep ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-slate-800'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};
