import React, { useState } from 'react';
import { Sparkles, UserPlus, LogIn } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Default name if login mode, otherwise use entered name
    const userName = isRegister ? name : email.split('@')[0] || 'Оқушы';
    onLogin(userName);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex flex-col justify-center items-center w-1/2 bg-gradient-to-br from-[#6366F1] to-purple-600 text-white p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl rounded-full w-[150%] h-[150%] -translate-x-1/4 -translate-y-1/4"></div>
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-5 bg-white/20 rounded-3xl backdrop-blur-md mb-8 shadow-2xl border border-white/30">
            <Sparkles className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-6xl font-extrabold mb-6 tracking-tight drop-shadow-md">CellDiv</h1>
          <p className="text-xl text-indigo-100 max-w-md mx-auto leading-relaxed font-medium">
            Жасуша бөлінуінің сырларын заманауи интерактивті платформада ашыңыз.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex flex-col justify-center w-full lg:w-1/2 p-8 sm:p-16 xl:p-24 bg-white shadow-[-20px_0_40px_-10px_rgba(0,0,0,0.05)] z-10 rounded-l-[40px] lg:-ml-10">
        <div className="max-w-md w-full mx-auto">
          <div className="lg:hidden flex items-center gap-3 mb-10 text-[#6366F1]">
            <Sparkles className="w-10 h-10" />
            <h1 className="text-4xl font-extrabold tracking-tight">CellDiv</h1>
          </div>
          
          <h2 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            {isRegister ? 'Тіркелу 🚀' : 'Қош келдіңіз! 👋'}
          </h2>
          <p className="text-lg text-slate-500 mb-10 font-medium">
            {isRegister ? 'Платформаға қосылу үшін мәліметтеріңізді енгізіңіз.' : 'Оқуды жалғастыру үшін жүйеге кіріңіз.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isRegister && (
              <div className="animate-fade-in">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Аты-жөніңіз</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:ring-4 focus:ring-indigo-500/20 focus:border-[#6366F1] outline-none transition-all bg-slate-50 focus:bg-white text-lg font-medium text-slate-900"
                  placeholder="Мұхтар Әуезов"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Email</label>
              <input 
                type="email" 
                required
                className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:ring-4 focus:ring-indigo-500/20 focus:border-[#6366F1] outline-none transition-all bg-slate-50 focus:bg-white text-lg font-medium text-slate-900"
                placeholder="student@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Құпия сөз</label>
              <input 
                type="password" 
                required
                className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:ring-4 focus:ring-indigo-500/20 focus:border-[#6366F1] outline-none transition-all bg-slate-50 focus:bg-white text-lg font-medium text-slate-900"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 mt-4 bg-[#6366F1] hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] flex justify-center items-center gap-2"
            >
              {isRegister ? (
                <><UserPlus className="w-6 h-6" /> Тіркелу</>
              ) : (
                <><LogIn className="w-6 h-6" /> Кіру</>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-slate-500 font-medium">
            {isRegister ? 'Аккаунтыңыз бар ма? ' : 'Аккаунтыңыз жоқ па? '}
            <button 
               onClick={() => setIsRegister(!isRegister)}
               className="text-[#6366F1] font-bold hover:underline"
            >
              {isRegister ? 'Кіру' : 'Тіркелу'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
