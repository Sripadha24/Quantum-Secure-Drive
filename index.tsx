
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

console.log('QuantumSecure: Initializing application...');
console.log('QuantumSecure: React Version:', React.version);

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("QuantumSecure: Critical error - Could not find root element");
  throw new Error("Could not find root element to mount to");
}

try {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log('QuantumSecure: Application mounted successfully');
} catch (error) {
  console.error('QuantumSecure: Failed to mount application', error);
}
