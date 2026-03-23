import React from 'react';
import { motion } from 'framer-motion';
import { Bug, ArrowRight, Zap, Sparkles, Orbit } from 'lucide-react';

const LandingPage = ({ onStart }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-galaxy-950">
      {/* Cosmic background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-galaxy-600 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-galaxy-500 rounded-full blur-[150px] animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-galaxy-900/50 text-galaxy-200 mb-8 border border-white/10 backdrop-blur-md">
            <Bug size={20} className="text-honey-400" />
            <span className="text-sm font-medium tracking-wide">AI-Powered Cosmic Pollination Analysis</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            Honeybee <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-galaxy-400 via-galaxy-500 to-honey-400">Vision Architect</span>
          </h1>

          <p className="text-xl text-galaxy-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Reconstructing celestial UV patterns for advanced pollination analysis.
            Bridge the gap between technology and the universe with our Pix2Pix AI engine.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="btn-primary flex items-center gap-2 mx-auto text-lg"
          >
            Upload Image <ArrowRight size={20} />
          </motion.button>
        </motion.div>

        {/* Feature quick view */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto"
        >
          {[
            { icon: <Zap className="text-honey-400" />, title: "UV Reconstruction", desc: "RGB to UV conversion using Pix2Pix" },
            { icon: <Sparkles className="text-galaxy-400" />, title: "Pattern Detection", desc: "Identify spectral markers for bees" },
            { icon: <Orbit className="text-galaxy-500" />, title: "Cosmic Insights", desc: "Actionable biodiversity analytics" },
          ].map((item, i) => (
            <div key={i} className="glass-card p-8 text-left hover:border-galaxy-400/50 transition-all duration-500 hover:scale-105">
              <div className="w-14 h-14 rounded-2xl bg-galaxy-800/50 flex items-center justify-center mb-6 border border-white/5">
                {item.icon}
              </div>
              <h3 className="font-bold text-xl mb-3 text-white">{item.title}</h3>
              <p className="text-sm text-galaxy-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
