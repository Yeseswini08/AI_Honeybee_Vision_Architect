import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  Sparkles, 
  Activity, 
  Cpu, 
  Eye, 
  Search, 
  CheckCircle2, 
  Orbit, 
  Info,
  RefreshCw,
  Sun,
  Droplets,
  Zap
} from 'lucide-react';

const Dashboard = ({ image, onReset }) => {
  const [processing, setProcessing] = useState(true);
  const [progress, setProgress] = useState(0);
  const [uvImage, setUvImage] = useState(null);
  const [error, setError] = useState(null);

  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    // 1. Progress Animation Simulation
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    // 2. Fetch Reconstructed UV and ML Analysis from Backend
    const processImage = async () => {
      try {
        const response = await fetch('http://localhost:5000/process', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image })
        });
        
        const data = await response.json();
        if (data.reconstructed) {
          setUvImage(data.reconstructed);
          setAnalysis(data.analysis);
        } else {
          setError('Model inference failed');
        }
      } catch (err) {
        console.error('Backend error:', err);
        setError('Connection to reconstruction engine failed');
      } finally {
        setProcessing(false);
      }
    };

    processImage();

    return () => clearInterval(timer);
  }, [image]);

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold text-white drop-shadow-glow">Analysis Dashboard</h1>
            <p className="text-galaxy-400">Honeybee Vision Architect AI Engine</p>
          </div>
          <button onClick={onReset} className="text-sm text-galaxy-500 hover:text-galaxy-300 transition-colors">
            Reset Analysis
          </button>
        </div>

        {/* Top Feature Grid: Verdict & Transformations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Analysis Verdict (2/3 width) */}
          <div className="lg:col-span-2 glass-card p-10 bg-gradient-to-br from-galaxy-900 via-galaxy-950 to-galaxy-900 text-white overflow-hidden relative border-white/10 h-full flex flex-col justify-between">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-galaxy-600 rounded-full blur-[100px] opacity-20" />
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-honey-500 rounded-full blur-[60px] opacity-10" />
            
            <div className="flex flex-col gap-8 relative z-10">
              <div className="flex-1">
                <h3 className="font-bold text-2xl mb-4">Analysis Verdict</h3>
                <div className="flex items-end gap-3 mb-6">
                  <span className="text-6xl font-display font-bold text-honey-400 drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]">
                    {analysis ? analysis.verdict : 'Analyzing'}
                  </span>
                  <span className="text-xs text-galaxy-300 mb-2 uppercase tracking-widest font-bold">
                    {analysis ? (analysis.suitability > 75 ? 'Optimal Specimen' : 'Average Specimen') : 'Neural Sync...'}
                  </span>
                </div>
                <p className="text-galaxy-200 leading-relaxed max-w-3xl mb-4">
                  {analysis ? analysis.description : 'The floral UV architecture is being scanned for centripetal bullseye patterns and landing strip visibility...'}
                </p>
              </div>

              <div className="p-8 bg-galaxy-800/40 rounded-3xl border border-white/5 backdrop-blur-sm w-full flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-[10px] text-galaxy-400 uppercase tracking-widest font-bold mb-1">Model Confidence</span>
                  <div className="text-5xl font-display font-bold text-galaxy-300">
                    {analysis ? (analysis.suitability * 0.8 + 18).toFixed(1) : '0.0'}%
                  </div>
                </div>
                
                <div className="flex-1 max-w-md w-full">
                  <div className="flex justify-between mb-4">
                    <span className="text-[10px] text-galaxy-500 uppercase font-bold tracking-tighter">Diagnostic Signal Intensity</span>
                    <span className="text-[10px] text-honey-500 uppercase font-bold tracking-tighter">Full Spectrum Sync</span>
                  </div>
                  <div className="flex gap-3">
                    {[1,2,3,4,5].map(i => (
                      <div 
                        key={i} 
                        className={`flex-1 h-3 rounded-full transition-all duration-1000 
                          ${analysis && i <= (analysis.suitability / 20) ? 'bg-honey-400 shadow-[0_0_20px_#f59e0b]' : 'bg-galaxy-900 border border-white/5'}`} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Image Transformations (1/3 width) */}
          <div className="lg:col-span-1 glass-card p-8 bg-galaxy-950/50 flex flex-col justify-between h-full">
            <h3 className="font-bold text-white text-xl mb-8 flex items-center gap-3">
              <Eye className="text-galaxy-400" /> Transformations
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="panel-image h-40 border border-white/10 rounded-2xl overflow-hidden">
                  <img src={image} className="w-full h-full object-cover" alt="Original" />
                </div>
                <p className="text-[10px] text-center text-galaxy-400 font-bold uppercase tracking-widest">Input RGB</p>
              </div>
              <div className="space-y-2">
                <div className="panel-image h-40 border border-galaxy-500/30 bg-galaxy-900/50 rounded-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-galaxy-500/20 to-honey-500/20 mix-blend-overlay group-hover:opacity-50 transition-opacity" />
                  {uvImage ? (
                    <img src={uvImage} className="w-full h-full object-cover" alt="UV" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-galaxy-500 text-center">
                      <RefreshCw className="animate-spin" />
                    </div>
                  )}
                </div>
                <p className="text-[10px] text-center text-honey-400 font-bold uppercase tracking-widest">Reconstructed UV</p>
              </div>
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        <AnimatePresence>
          {processing && (
            <motion.div 
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-galaxy-950/80 backdrop-blur-md flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-20 h-20 border-4 border-galaxy-500 border-t-transparent rounded-full animate-spin mx-auto mb-6 shadow-[0_0_30px_rgba(124,58,237,0.3)]" />
                <p className="text-2xl font-bold text-white mb-2">Analyzing Floral Architecture...</p>
                <p className="text-galaxy-400 font-medium">{progress}% complete</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Pollination Analysis Engine */}
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Info className="text-honey-400" />
                <h3 className="font-bold text-xl text-white">Pollination Analysis</h3>
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-galaxy-800 text-galaxy-300 rounded-full border border-white/5 uppercase tracking-widest">Real-time AI</span>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-galaxy-200">Suitability Assessment</span>
                  <span className="text-sm font-bold text-galaxy-400">{analysis ? (analysis.suitability > 75 ? 'OPTIMAL' : 'AVERAGE') : 'PROCESSING...'}</span>
                </div>
                <div className="h-2 w-full bg-galaxy-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-galaxy-500 shadow-[0_0_10px_#7c3aed]" 
                    initial={{ width: 0 }} 
                    animate={{ width: analysis ? `${analysis.suitability}%` : 0 }} 
                    transition={{ delay: 1, duration: 1.5 }} 
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-galaxy-200">Success Rate Prediction</span>
                  <span className="text-sm font-bold text-honey-400">{analysis ? `${analysis.success_rate}%` : '0%'}</span>
                </div>
                <div className="h-2 w-full bg-galaxy-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-honey-400 shadow-[0_0_10px_#f59e0b]" 
                    initial={{ width: 0 }} 
                    animate={{ width: analysis ? `${analysis.success_rate}%` : 0 }} 
                    transition={{ delay: 1.2, duration: 1.5 }} 
                  />
                </div>
              </div>
              <div className="p-5 bg-galaxy-800/40 rounded-2xl flex items-center gap-4 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-galaxy-700/30 flex items-center justify-center text-galaxy-400 shadow-inner">
                  <CheckCircle2 size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Biodiversity Impact</h4>
                  <p className="text-xs text-galaxy-400">
                    {analysis ? (
                      analysis.suitability > 75 
                        ? "High Precision: Optimal floral guides for local apiary health."
                        : analysis.suitability > 50
                          ? "Steady Growth: Significant support for diverse pollinator species."
                          : "Restoration Opportunity: Enhancing UV signals will boost pollinator density."
                    ) : "Awaiting Neural Sync..."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Strategic Suggestion System */}
          <div className="glass-card p-8">
            <h3 className="font-bold text-white text-xl mb-8 flex items-center gap-3">
              <Orbit className="text-galaxy-400 animate-spin-slow" /> Suggestions/Recommendations
            </h3>
            <div className="space-y-4">
              {(analysis?.recommendations || [
                { icon: 'Star', title: 'Loading Advice', desc: 'Syncing with neural analysis engine...', label: 'Standby' },
                { icon: 'CheckCircle2', title: 'Data Integrity', desc: 'Verifying spectral reconstruction accuracy...', label: 'Active' },
                { icon: 'RefreshCw', title: 'Model Update', desc: 'Ready for full-spectrum landscape mapping.', label: 'v2.4' },
              ]).map((item, i) => {
                const IconComp = {
                  Star: <Star className="text-honey-400" />,
                  CheckCircle2: <CheckCircle2 className="text-galaxy-400" />,
                  RefreshCw: <RefreshCw className="text-galaxy-400" />,
                  Sun: <Sun className="text-honey-400" />,
                  Droplets: <Droplets className="text-blue-400" />,
                  Zap: <Zap className="text-amber-400" />,
                  Info: <Info className="text-galaxy-400" />,
                  Orbit: <Orbit className="text-galaxy-400" />,
                  Sparkles: <Sparkles className="text-honey-400" />
                }[item.icon] || <Star className="text-honey-400" />;

                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="p-6 bg-galaxy-800/40 rounded-2xl flex items-start gap-6 border border-white/5 hover:border-galaxy-500/30 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-galaxy-700/50 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                      {IconComp}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-white text-lg">{item.title}</h4>
                        {item.label && (
                          <span className="text-[10px] bg-galaxy-700 px-2 py-1 rounded text-galaxy-300 uppercase tracking-widest font-bold">
                            {item.label}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-galaxy-300 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
