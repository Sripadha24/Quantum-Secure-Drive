
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  keyRotationDate: string;
}

export interface FileEntry {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  uploadDate: string;
  encryptionStatus: 'Quantum-Encrypted' | 'Legacy-Fallback' | 'Processing';
  algorithm: string;
  integrityHash: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: 'UPLOAD' | 'DOWNLOAD' | 'DELETE' | 'KEY_ROTATION' | 'LOGIN';
  fileName?: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
}

export enum UploadStage {
  IDLE = 'IDLE',
  ENCRYPTING = 'ENCRYPTING',
  CHUNKING = 'CHUNKING',
  UPLOADING = 'UPLOADING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export enum DownloadStage {
  IDLE = 'IDLE',
  FETCHING = 'FETCHING',
  VERIFYING = 'VERIFYING',
  DECRYPTING = 'DECRYPTING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
