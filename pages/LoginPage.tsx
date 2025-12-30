
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Icons, COLORS } from '../constants';
import { Link, useNavigate } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await login(email);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen gradient-bg flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-2xl font-bold text-white mb-2">
            <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">Q</div>
            QuantumSecure
          </div>
          <p className="text-slate-400 text-sm">Secure Authentication Protocol</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Welcome Back</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Secure Email</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
                placeholder="name@quantumsecure.io"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Passphrase</label>
              <input 
                type="password" 
                required 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all"
                placeholder="••••••••••••"
              />
            </div>
            
            <div className="p-4 bg-slate-50 rounded-xl flex gap-3 mt-4">
              <div className="text-cyan-500 shrink-0"><Icons.Shield /></div>
              <p className="text-[10px] text-slate-500 leading-relaxed font-medium uppercase">
                Notice: Your encryption keys are generated and stored exclusively on your device. We never receive your plaintext password or keys.
              </p>
            </div>

            <Button type="submit" loading={isLoading} className="w-full py-4 rounded-xl text-lg font-bold">
              Initiate Secure Session
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500">
            New to QuantumSecure? <Link to="/register" className="text-cyan-600 font-bold hover:underline">Create Account</Link>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center gap-6 text-slate-500 text-xs">
          <a href="#" className="hover:text-white transition-colors">Security Whitepaper</a>
          <a href="#" className="hover:text-white transition-colors">Recovery Guide</a>
        </div>
      </div>
    </div>
  );
};
