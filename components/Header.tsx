import React from 'react';
import { BookOpen } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-700 to-purple-800 text-white p-6 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <BookOpen size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">HKDSE ChemMaster</h1>
            <p className="text-indigo-100 text-sm">Addition Polymerization (加成聚合作用) Study Tool</p>
          </div>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-xs font-mono bg-black/20 px-2 py-1 rounded text-indigo-200">
            Level: F.5 (DSE)
          </div>
        </div>
      </div>
    </header>
  );
};