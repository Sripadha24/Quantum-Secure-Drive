
import React from 'react';
import { Icons, COLORS } from '../constants';
import { useAuth } from '../context/AuthContext';

export const SecurityDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 lg:space-y-8 max-w-5xl">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-0">
          <div className="w-12 h-12 lg:mb-4 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0">
            <Icons.Shield />
          </div>
          <div>
            <h3 className="text-sm lg:text-lg font-bold text-slate-800">Security Score</h3>
            <p className="text-2xl lg:text-3xl font-bold text-slate-900 mt-1 lg:mt-2">A+</p>
            <p className="text-[10px] text-slate-500 mt-0.5">NIST Level 5</p>
          </div>
        </div>
        
        <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-0">
          <div className="w-12 h-12 lg:mb-4 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center shrink-0">
            <Icons.Key />
          </div>
          <div>
            <h3 className="text-sm lg:text-lg font-bold text-slate-800">Key Health</h3>
            <p className="text-2xl lg:text-3xl font-bold text-slate-900 mt-1 lg:mt-2">Optimal</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Rotated: {new Date(user?.keyRotationDate || '').toLocaleDateString()}</p>
          </div>
        </div>

        <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-0 sm:col-span-2 lg:col-span-1">
          <div className="w-12 h-12 lg:mb-4 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center shrink-0">
            <Icons.Lock />
          </div>
          <div>
            <h3 className="text-sm lg:text-lg font-bold text-slate-800">Algorithm</h3>
            <p className="text-base lg:text-xl font-mono font-bold text-slate-900 mt-1 lg:mt-2 truncate">Hybrid ML-KEM</p>
            <p className="text-[10px] text-slate-500 mt-0.5">PQC-Enabled HSM</p>
          </div>
        </div>
      </div>

      {/* Security Explanation */}
      <div className="bg-slate-900 rounded-3xl p-6 lg:p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 hidden lg:block">
          <Icons.Shield />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4">Encryption Philosophy</h2>
          <p className="text-sm lg:text-base text-slate-400 mb-6 lg:mb-8 leading-relaxed">
            QuantumSecure utilizes a hybrid cryptographic approach. We wrap traditional Elliptic Curve keys within Lattice-Based ML-KEM structures, providing dual-layer safety against both current and future computation threats.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-2xl">
              <div className="text-cyan-400 mt-0.5 shrink-0"><Icons.Shield /></div>
              <div>
                <p className="font-bold text-sm">Post-Quantum Ready</p>
                <p className="text-[10px] text-slate-500 leading-normal mt-1 italic">ML-KEM and ML-DSA standards ready for the Q-day.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-2xl">
              <div className="text-cyan-400 mt-0.5 shrink-0"><Icons.Lock /></div>
              <div>
                <p className="font-bold text-sm">Zero-Knowledge</p>
                <p className="text-[10px] text-slate-500 leading-normal mt-1 italic">Keys are generated locally. We have no mechanism to unlock your files.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Security Checklist</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { label: "End-to-end encryption", status: true },
            { label: "Post-quantum active", status: true },
            { label: "Regional dispersal", status: true },
            { label: "Hardware fallback", status: false, note: "Pro Exclusive" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 px-6">
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${item.status ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                   {item.status ? '✓' : ''}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">{item.label}</p>
                  {item.note && <p className="text-[10px] text-slate-400 font-medium">{item.note}</p>}
                </div>
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-widest ${item.status ? 'text-green-600' : 'text-slate-300'}`}>
                {item.status ? 'Active' : 'N/A'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
