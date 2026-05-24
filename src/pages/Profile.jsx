import React from 'react';
import { User, Trophy, Star, Shield, LogOut, CheckCircle2 } from 'lucide-react';

export default function Profile({ userProfile, tasksCompleted, courseProgress, quizScore, onLogout }) {
  
  const completedTasksCount = Object.values(tasksCompleted).filter(Boolean).length;
  const totalTasks = Object.keys(tasksCompleted).length;

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      <div className="bg-white rounded-[40px] p-10 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-[#6366F1] to-purple-500"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 mt-12 text-center md:text-left">
          <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-xl flex items-center justify-center text-5xl font-bold text-[#6366F1]">
            {userProfile?.name?.charAt(0) || 'А'}
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2">{userProfile?.name}</h1>
            <p className="text-slate-500 text-lg font-medium flex items-center justify-center md:justify-start gap-2 mb-2">
              <Shield className="w-5 h-5 text-indigo-500" />
              CellDiv Оқушысы
            </p>
            <p className="text-slate-400 text-sm font-medium">Күйі: Белсенді оқушы</p>
          </div>
          <div className="md:ml-auto">
             <button 
                onClick={onLogout}
                className="px-6 py-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl font-bold transition-colors flex items-center gap-2"
             >
                <LogOut className="w-5 h-5" /> Шығу
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
           <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center mb-4">
              <Trophy className="w-8 h-8 text-yellow-500" />
           </div>
           <h3 className="text-slate-500 font-bold mb-1">Жалпы XP</h3>
           <p className="text-4xl font-extrabold text-slate-900">{userProfile?.xp}</p>
        </div>
        
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
           <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#6366F1]" />
           </div>
           <h3 className="text-slate-500 font-bold mb-1">Тапсырмалар</h3>
           <p className="text-4xl font-extrabold text-slate-900">{completedTasksCount}/{totalTasks}</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
           <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4">
              <Star className="w-8 h-8 text-emerald-500" />
           </div>
           <h3 className="text-slate-500 font-bold mb-1">Тест нәтижесі</h3>
           <p className="text-4xl font-extrabold text-slate-900">{quizScore !== null ? `${quizScore}/5` : '—'}</p>
        </div>
      </div>

      <div className="bg-white rounded-[40px] p-10 shadow-sm border border-slate-100">
        <h3 className="text-2xl font-extrabold text-slate-900 mb-6">Жетістіктер (Badges)</h3>
        <div className="flex flex-wrap gap-4">
          {userProfile?.badges.map((badge, idx) => (
             <div key={idx} className="px-5 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#6366F1]" />
                <span className="font-bold text-[#6366F1]">{badge}</span>
             </div>
          ))}
          {quizScore === 5 && (
             <div className="px-5 py-3 bg-yellow-50 border border-yellow-100 rounded-2xl flex items-center gap-3">
                <Star className="w-6 h-6 text-yellow-500" />
                <span className="font-bold text-yellow-600">Тест Шебері</span>
             </div>
          )}
          {courseProgress.mitosis && (
             <div className="px-5 py-3 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3">
                <Trophy className="w-6 h-6 text-emerald-500" />
                <span className="font-bold text-emerald-600">Митозды меңгерді</span>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
