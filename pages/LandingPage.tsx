
import React from 'react';
import { Link } from 'react-router-dom';
import { Icons, COLORS } from '../constants';
import { Button } from '../components/Button';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen gradient-bg text-white selection:bg-cyan-500 selection:text-white">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center font-bold">Q</div>
          QuantumSecure
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-white transition-colors">Technology</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-white transition-colors">Security Audit</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium hover:text-cyan-400">Sign In</Link>
          <Link to="/register">
            <Button size="sm" className="shadow-lg shadow-cyan-500/20">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <header className="max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Icons.Shield /> Next-Gen Cloud Storage
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Zero-Trust Storage.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">Post-Quantum</span> Secure.
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
            The world's first cloud storage platform where encryption keys never leave your device. Protected by NIST-standardized lattice-based cryptography.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/register">
              <Button size="lg" className="px-10 h-14 text-lg">Create Secure Account</Button>
            </Link>
            <Button variant="outline" size="lg" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white h-14 px-10 text-lg">
              Read Whitepaper
            </Button>
          </div>
          <div className="mt-12 flex items-center gap-6 text-slate-500 grayscale opacity-50">
            <div className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-tighter">NIST Compatible</div>
            <div className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-tighter">SOC2 Compliant</div>
            <div className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-tighter">Open Source Logic</div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-10 bg-cyan-500/10 blur-[100px] rounded-full"></div>
          <div className="relative bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="text-[10px] font-mono text-cyan-400/50">ENC_LAT_CRYPTO_INIT</div>
            </div>
            
            {/* Architecture Illustration Simulation */}
            <div className="space-y-6">
              <div className="p-4 bg-slate-900/80 border border-cyan-500/30 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-500 rounded-lg"><Icons.Key /></div>
                  <span className="text-sm font-mono">Local Master Key</span>
                </div>
                <div className="text-xs text-green-400 font-bold">GEN_OK</div>
              </div>
              <div className="flex justify-center h-8 relative">
                <div className="w-px h-full bg-gradient-to-b from-cyan-500 to-transparent"></div>
              </div>
              <div className="p-4 bg-slate-900/80 border border-slate-700 rounded-xl flex items-center gap-3">
                <div className="p-2 bg-slate-700 rounded-lg"><Icons.Lock /></div>
                <span className="text-sm font-mono">Quantum-Resistant Layer</span>
              </div>
              <div className="flex justify-center h-8 relative">
                <div className="w-px h-full bg-gradient-to-b from-slate-700 to-cyan-500"></div>
              </div>
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center gap-3 animate-pulse">
                <div className="p-2 bg-teal-500 rounded-lg"><Icons.Cloud /></div>
                <span className="text-sm font-mono">Encrypted Chunks Store</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-8">
        {[
          { title: "Client-Side Encryption", desc: "Your data is transformed into cipher-text before it even leaves your browser window.", icon: Icons.Lock },
          { title: "Post-Quantum Security", desc: "Built with ML-KEM and ML-DSA algorithms designed to withstand future quantum computer attacks.", icon: Icons.Shield },
          { title: "Zero-Knowledge Proofs", desc: "Even our administrators cannot see your file names, types, or contents. Ever.", icon: Icons.Cloud }
        ].map(f => (
          <div key={f.title} className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 transition-all">
            <div className="w-12 h-12 bg-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center mb-6">
              <f.icon />
            </div>
            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-slate-500 text-sm">
            © 2024 QuantumSecure Drive. Built for the future of privacy.
          </div>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-cyan-400">Security Audit</a>
            <a href="#" className="hover:text-cyan-400">Documentation</a>
            <a href="#" className="hover:text-cyan-400">GitHub</a>
            <a href="#" className="hover:text-cyan-400">Transparency Report</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
