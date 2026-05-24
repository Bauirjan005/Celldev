import React from 'react';
import { Home, BookOpen, CheckSquare, HelpCircle, User, LogOut, Sparkles } from 'lucide-react';

export default function Sidebar({ currentRoute, setRoute, onLogout }) {
  const menuItems = [
    { id: 'dashboard', label: 'Басты бет', icon: Home },
    { id: 'courses', label: 'Курстар', icon: BookOpen },
    { id: 'tasks', label: 'Тапсырмалар', icon: CheckSquare },
    { id: 'quiz', label: 'Тест', icon: HelpCircle },
    { id: 'profile', label: 'Профиль', icon: User },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 bg-white border-r border-slate-200 shadow-sm z-20">
      <div className="p-8 flex items-center gap-3">
        <div className="p-2 bg-indigo-50 rounded-xl">
          <Sparkles className="w-8 h-8 text-[#6366F1]" />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">CellDiv</h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentRoute === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setRoute(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm ${
                isActive 
                  ? 'bg-[#6366F1] text-white shadow-md shadow-indigo-200' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm text-red-500 hover:bg-red-50"
        >
          <LogOut className="w-5 h-5" />
          Шығу
        </button>
      </div>
    </aside>
  );
}
