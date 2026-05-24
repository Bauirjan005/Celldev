import React from 'react';
import { Search, Bell, Trophy } from 'lucide-react';

export default function Header({ userProfile }) {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 px-8 py-5 flex items-center justify-between shadow-sm">
      <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Сәлем, {userProfile?.name}! 👋</h2>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-700 rounded-full font-bold shadow-inner">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <span>{userProfile?.xp} XP</span>
        </div>

        <div className="relative hidden lg:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Курс іздеу..." 
            className="pl-11 pr-4 py-2.5 bg-slate-100 border-transparent focus:bg-white focus:border-[#6366F1] focus:ring-2 focus:ring-indigo-100 rounded-2xl outline-none transition-all text-sm font-medium w-64"
          />
        </div>
        
        <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#6366F1] to-purple-500 border-2 border-white shadow-md cursor-pointer flex items-center justify-center text-white font-bold text-lg">
          {userProfile?.name?.charAt(0) || 'А'}
        </div>
      </div>
    </header>
  );
}
