'use client';

import { Crown, Bell } from 'lucide-react';
import Link from 'next/link';

export default function TopNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="flex justify-between items-center h-16 px-4 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">NutriFit BR</h1>
            <p className="text-xs text-gray-500">Sua saúde em primeiro lugar</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Link
            href="/premium"
            className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-full text-sm font-semibold hover:shadow-lg transition-all"
          >
            <Crown className="w-4 h-4" />
            <span>Premium</span>
          </Link>
          
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </nav>
  );
}
