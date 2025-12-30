
import React from 'react';
import { Icons } from '../constants';

interface Step {
  label: string;
  status: 'pending' | 'active' | 'completed';
}

interface SecurityProcessProps {
  steps: Step[];
  title: string;
}

export const SecurityProcess: React.FC<SecurityProcessProps> = ({ steps, title }) => {
  return (
    <div className="bg-slate-900 text-white rounded-xl p-6 shadow-xl border border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
          <Icons.Shield />
        </div>
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="text-xs text-slate-400">Zero-Trust Protocol V4.2</p>
        </div>
      </div>

      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors duration-300
              ${step.status === 'completed' ? 'bg-cyan-500 border-cyan-500 text-white' : 
                step.status === 'active' ? 'border-cyan-400 text-cyan-400 animate-pulse' : 
                'border-slate-700 text-slate-500'}`}>
              {step.status === 'completed' ? '✓' : idx + 1}
            </div>
            <div className="flex-1">
              <p className={`text-sm font-medium ${step.status === 'pending' ? 'text-slate-500' : 'text-slate-100'}`}>
                {step.label}
              </p>
              {step.status === 'active' && (
                <div className="h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-cyan-400 animate-[progress_2s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800">
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          <Icons.Lock /> End-to-End Client Side Logic Only
        </p>
      </div>
    </div>
  );
};
