
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Icons } from '../constants';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl space-y-8">
      <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Personal Profile</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-bold text-cyan-500 uppercase">
               {user?.name?.[0]}
             </div>
             <div>
               <p className="font-bold text-slate-800">{user?.name}</p>
               <p className="text-sm text-slate-500">{user?.email}</p>
             </div>
          </div>
        </div>
      </section>

      <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Security Preferences</h3>
          <span className="px-2 py-1 bg-cyan-50 text-cyan-600 rounded text-[10px] font-bold uppercase">Pro Protection</span>
        </div>
        <div className="space-y-6">
          <div className="flex items-center justify-between py-4 border-b border-slate-50">
            <div>
              <p className="text-sm font-bold text-slate-700">Master Key Rotation</p>
              <p className="text-xs text-slate-500">Automatically cycle encryption keys every 90 days.</p>
            </div>
            <div className="w-10 h-5 bg-cyan-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex items-center justify-between py-4 border-b border-slate-50">
            <div>
              <p className="text-sm font-bold text-slate-700">Two-Factor Authentication (U2F)</p>
              <p className="text-xs text-slate-500">Require a physical hardware key for decryption.</p>
            </div>
            <div className="w-10 h-5 bg-slate-200 rounded-full relative">
              <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
            </div>
          </div>
          <div className="pt-4">
             <Button variant="outline" className="text-red-500 border-red-100 hover:bg-red-50 hover:border-red-200">Rotate Master Encryption Key</Button>
             <p className="mt-2 text-[10px] text-slate-400">Warning: Rotating your master key will re-encrypt all existing files. This may take several minutes.</p>
          </div>
        </div>
      </section>

      <div className="text-center p-8">
        <p className="text-xs text-slate-400">QuantumSecure V1.4.2-stable • Node ID: qs-alpha-0922</p>
      </div>
    </div>
  );
};
