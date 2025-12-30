
import React, { useState, useEffect } from 'react';
import { mockApi } from '../services/mockApi';
import { ActivityLog } from '../types';
import { Icons } from '../constants';

export const ActivityLogs: React.FC = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    mockApi.getLogs().then(data => {
      setLogs(data);
      setIsLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-slate-400">Loading audit trail...</div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase font-bold">
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Context</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map(log => (
                <tr key={log.id} className="text-sm">
                  <td className="px-6 py-4 text-slate-500 font-mono">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-700">{log.action}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 italic">
                    {log.fileName ? `File: ${log.fileName}` : 'User Session'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${log.status === 'SUCCESS' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      
      <div className="p-6 bg-cyan-50 border border-cyan-100 rounded-2xl flex items-center gap-4">
         <div className="p-3 bg-cyan-500 text-white rounded-xl"><Icons.Activity /></div>
         <div>
           <p className="text-sm font-bold text-cyan-800">Immutable Ledger</p>
           <p className="text-xs text-cyan-600">These logs are cryptographically signed by your device key and mirrored across your trusted devices for transparency.</p>
         </div>
      </div>
    </div>
  );
};
