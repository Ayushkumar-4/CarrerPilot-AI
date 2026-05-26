import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 relative z-10 hide-scrollbar">
        <div className="absolute top-0 left-0 right-0 h-96 bg-brand-500/5 blur-[150px] -z-10 pointer-events-none"></div>
        <div className="max-w-6xl mx-auto w-full h-full">
           {children}
        </div>
      </main>
    </div>
  );
}
