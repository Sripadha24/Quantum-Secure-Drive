
import { FileEntry, ActivityLog, User, UserRole } from '../types';

const STORAGE_KEY = 'quantum_secure_files';
const LOGS_KEY = 'quantum_secure_logs';

const MOCK_FILES: FileEntry[] = [
  {
    id: '1',
    name: 'Security_Plan_2024.pdf',
    size: 2450000,
    mimeType: 'application/pdf',
    uploadDate: '2024-03-15T10:00:00Z',
    encryptionStatus: 'Quantum-Encrypted',
    algorithm: 'Kyber-1024 + AES-256-GCM',
    integrityHash: 'sha3-512:a89f...2d1'
  },
  {
    id: '2',
    name: 'Source_Code_Archive.zip',
    size: 154000000,
    mimeType: 'application/zip',
    uploadDate: '2024-03-14T14:20:00Z',
    encryptionStatus: 'Quantum-Encrypted',
    algorithm: 'Dilithium-5 + AES-256-GCM',
    integrityHash: 'sha3-512:f2c1...9e0'
  }
];

const MOCK_LOGS: ActivityLog[] = [
  { id: 'l1', timestamp: new Date().toISOString(), action: 'LOGIN', status: 'SUCCESS' },
  { id: 'l2', timestamp: new Date(Date.now() - 3600000).toISOString(), action: 'UPLOAD', fileName: 'Security_Plan_2024.pdf', status: 'SUCCESS' },
];

export const mockApi = {
  getFiles: async (): Promise<FileEntry[]> => {
    await new Promise(r => setTimeout(r, 600));
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : MOCK_FILES;
  },

  uploadFile: async (file: Partial<FileEntry>): Promise<FileEntry> => {
    const newFile: FileEntry = {
      id: Math.random().toString(36).substr(2, 9),
      name: file.name || 'Untitled',
      size: file.size || 0,
      mimeType: file.mimeType || 'application/octet-stream',
      uploadDate: new Date().toISOString(),
      encryptionStatus: 'Quantum-Encrypted',
      algorithm: 'Kyber-1024 + AES-256-GCM',
      integrityHash: `sha3-512:${Math.random().toString(16).substr(2, 8)}...`
    };
    
    const current = await mockApi.getFiles();
    const updated = [newFile, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    // Log activity
    const logs = await mockApi.getLogs();
    localStorage.setItem(LOGS_KEY, JSON.stringify([{
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      action: 'UPLOAD',
      fileName: newFile.name,
      status: 'SUCCESS'
    }, ...logs]));

    return newFile;
  },

  deleteFile: async (id: string): Promise<void> => {
    const current = await mockApi.getFiles();
    const updated = current.filter(f => f.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  getLogs: async (): Promise<ActivityLog[]> => {
    await new Promise(r => setTimeout(r, 400));
    const stored = localStorage.getItem(LOGS_KEY);
    return stored ? JSON.parse(stored) : MOCK_LOGS;
  },

  login: async (email: string): Promise<User> => {
    await new Promise(r => setTimeout(r, 1000));
    return {
      id: 'u1',
      email,
      name: email.split('@')[0],
      role: UserRole.USER,
      keyRotationDate: new Date(Date.now() - 86400000 * 30).toISOString()
    };
  }
};
