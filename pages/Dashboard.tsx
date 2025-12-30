
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { mockApi } from '../services/mockApi';
import { FileEntry, UploadStage } from '../types';
import { Icons } from '../constants';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

export const Dashboard: React.FC = () => {
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<FileEntry | null>(null);
  
  // Upload State
  const [uploadStage, setUploadStage] = useState<UploadStage>(UploadStage.IDLE);
  const [uploadingFileName, setUploadingFileName] = useState('');
  const isCancelledRef = useRef(false);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    const data = await mockApi.getFiles();
    setFiles(data);
    setIsLoading(false);
  };

  const handleCancelUpload = () => {
    isCancelledRef.current = true;
    setUploadStage(UploadStage.IDLE);
    setUploadingFileName('');
  };

  const handleUploadClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (!file) return;
      
      isCancelledRef.current = false;
      setUploadingFileName(file.name);
      setUploadStage(UploadStage.ENCRYPTING);
      
      const checkCancelled = () => isCancelledRef.current;

      await new Promise(r => setTimeout(r, 1800));
      if (checkCancelled()) return;
      
      setUploadStage(UploadStage.CHUNKING);
      await new Promise(r => setTimeout(r, 1500));
      if (checkCancelled()) return;
      
      setUploadStage(UploadStage.UPLOADING);
      
      const newFile = await mockApi.uploadFile({
        name: file.name,
        size: file.size,
        mimeType: file.type
      });
      
      if (checkCancelled()) return;
      
      setUploadStage(UploadStage.COMPLETED);
      setTimeout(() => {
        if (!isCancelledRef.current) {
          setUploadStage(UploadStage.IDLE);
          loadFiles();
        }
      }, 2000);
    };
    input.click();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Permanently delete this secure entry?')) {
      await mockApi.deleteFile(id);
      loadFiles();
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const progressPercent = useMemo(() => {
    switch (uploadStage) {
      case UploadStage.ENCRYPTING: return 25;
      case UploadStage.CHUNKING: return 50;
      case UploadStage.UPLOADING: return 85;
      case UploadStage.COMPLETED: return 100;
      default: return 0;
    }
  }, [uploadStage]);

  const stageDescription = useMemo(() => {
    switch (uploadStage) {
      case UploadStage.ENCRYPTING: return "Kyber-1024 key sealing...";
      case UploadStage.CHUNKING: return "Generating shards...";
      case UploadStage.UPLOADING: return "Tunneling data...";
      case UploadStage.COMPLETED: return "Upload finalized.";
      default: return "";
    }
  }, [uploadStage]);

  const cryptoStack = useMemo(() => {
    if (!selectedFile) return null;
    const parts = selectedFile.algorithm.split(' + ');
    return { pqc: parts[0] || 'Unknown PQC', symmetric: parts[1] || 'AES-256-GCM' };
  }, [selectedFile]);

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-800">My Secured Storage</h1>
          <p className="text-sm text-slate-500">Managing {files.length} quantum-encrypted files</p>
        </div>
        <Button onClick={handleUploadClick} className="w-full sm:w-auto gap-2 shadow-lg shadow-cyan-500/20 py-3 sm:py-2">
          <Icons.Upload /> Upload File
        </Button>
      </div>

      {/* Upload Status Banner */}
      {uploadStage !== UploadStage.IDLE && (
        <div className="bg-white rounded-2xl border border-cyan-100 shadow-sm p-4 lg:p-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:block p-2.5 bg-cyan-500 text-white rounded-xl shadow-lg shadow-cyan-500/20">
                <Icons.Shield />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800 flex items-center gap-2 truncate">
                  Securing: {uploadingFileName}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-medium truncate">
                  {stageDescription}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className={`text-sm lg:text-lg font-bold ${uploadStage === UploadStage.COMPLETED ? 'text-green-500' : 'text-cyan-600'}`}>
                {progressPercent}%
              </span>
              {uploadStage !== UploadStage.COMPLETED && (
                <button onClick={handleCancelUpload} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-red-500 transition-colors">
                  <Icons.X />
                </button>
              )}
            </div>
          </div>
          <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className={`absolute top-0 left-0 h-full transition-all duration-700 ease-out ${uploadStage === UploadStage.COMPLETED ? 'bg-green-500' : 'bg-cyan-500'}`} style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      )}

      {/* File List / Mobile Card View */}
      <div className="space-y-3 lg:space-y-0 lg:bg-white lg:rounded-2xl lg:border lg:border-slate-200 lg:shadow-sm lg:overflow-hidden">
        {isLoading ? (
          <div className="p-12 flex flex-col items-center justify-center text-slate-400">
            <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-sm">Decrypting metadata...</p>
          </div>
        ) : files.length === 0 ? (
          <div className="p-10 lg:p-20 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-100 lg:border-none">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
              <Icons.Cloud />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">Empty Storage</h3>
            <p className="text-slate-500 max-w-xs mx-auto mt-2 text-sm">All uploaded files will appear here under full quantum protection.</p>
          </div>
        ) : (
          <>
            {/* Table View - Desktop Only */}
            <div className="hidden lg:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                    <th className="px-6 py-4">File Name</th>
                    <th className="px-6 py-4">Encryption</th>
                    <th className="px-6 py-4">Size</th>
                    <th className="px-6 py-4">Uploaded</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {files.map(file => (
                    <tr key={file.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <button onClick={() => setSelectedFile(file)} className="flex items-center gap-3 text-slate-700 hover:text-cyan-600 font-medium text-sm">
                          <div className="p-2 bg-slate-100 rounded text-slate-400 group-hover:bg-cyan-50 group-hover:text-cyan-500 transition-colors"><Icons.File /></div>
                          <span className="truncate max-w-[200px]">{file.name}</span>
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-tight border border-green-100">
                          <Icons.Lock /> {file.encryptionStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{formatSize(file.size)}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{new Date(file.uploadDate).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 text-slate-400 hover:text-cyan-600"><Icons.Download /></button>
                          <button onClick={() => handleDelete(file.id)} className="p-2 text-slate-400 hover:text-red-500"><Icons.X /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Card View - Mobile Only */}
            <div className="lg:hidden space-y-3">
              {files.map(file => (
                <div key={file.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
                  <button onClick={() => setSelectedFile(file)} className="flex items-center gap-3 text-left min-w-0">
                    <div className="p-2.5 bg-slate-50 text-slate-400 rounded-xl"><Icons.File /></div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-800 truncate">{file.name}</p>
                      <p className="text-[10px] text-slate-500">{formatSize(file.size)} • {new Date(file.uploadDate).toLocaleDateString()}</p>
                    </div>
                  </button>
                  <div className="flex items-center gap-1 shrink-0">
                    <button className="p-2 text-slate-400 hover:text-cyan-600"><Icons.Download /></button>
                    <button onClick={() => handleDelete(file.id)} className="p-2 text-slate-400 hover:text-red-500"><Icons.X /></button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* File Details Modal */}
      <Modal isOpen={!!selectedFile} onClose={() => setSelectedFile(null)} title="Security Manifest" footer={<Button variant="primary" className="w-full gap-2 py-3"><Icons.Download /> Decrypt & Download</Button>}>
        {selectedFile && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400"><Icons.File /></div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 truncate text-sm sm:text-base">{selectedFile.name}</h4>
                <p className="text-[10px] sm:text-xs text-slate-500 uppercase font-bold tracking-widest">{formatSize(selectedFile.size)} • {selectedFile.mimeType}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                <p className="text-[10px] font-bold text-green-600 flex items-center gap-1"><Icons.Shield /> Verified</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Integrity</p>
                <p className="text-[10px] font-bold text-cyan-600 flex items-center gap-1"><Icons.Lock /> SHA3-512</p>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-800">
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <span className="w-1 h-1 bg-cyan-500 rounded-full animate-pulse"></span>
                Encryption Stack
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Post-Quantum</span>
                  <span className="font-mono text-cyan-400">{cryptoStack?.pqc}</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Symmetric</span>
                  <span className="font-mono text-cyan-400">{cryptoStack?.symmetric}</span>
                </div>
              </div>
            </div>

            <div className="bg-cyan-50/50 p-4 rounded-xl border border-cyan-100 text-[10px] sm:text-xs text-cyan-800 leading-relaxed italic">
              "This file is distributed across multiple regional encrypted buckets. Decryption requires the session key held in this browser."
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
