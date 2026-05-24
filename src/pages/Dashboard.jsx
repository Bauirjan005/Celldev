import React from 'react';
import { PlayCircle, Trophy, CheckSquare, Target } from 'lucide-react';

export default function Dashboard({ setRoute, userProfile, courseProgress, tasksCompleted, quizScore }) {
  
  const completedTasksCount = Object.values(tasksCompleted).filter(Boolean).length;
  const totalTasks = Object.keys(tasksCompleted).length;
  const taskProgress = (completedTasksCount / totalTasks) * 100;
  
  const courseCompleted = (courseProgress.mitosis ? 1 : 0) + (courseProgress.dna ? 1 : 0) + (courseProgress.genetics ? 1 : 0);
  const totalCourses = 3;
  const courseProgressPercentage = (courseCompleted / totalCourses) * 100;
  
  const totalProgress = Math.round((taskProgress + courseProgressPercentage + (quizScore !== null ? (quizScore/5)*100 : 0)) / 3) || 0;
  const dashOffset = 440 - (440 * totalProgress) / 100;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Current Course */}
        <div className="lg:col-span-2 bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-br from-[#6366F1]/10 to-purple-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <span className="inline-block px-4 py-1.5 bg-indigo-50 text-[#6366F1] font-bold text-sm rounded-full mb-6">Ағымдағы курс</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Жасуша бөлінуі: Митоз және Мейоз 🧬</h2>
            <p className="text-slate-500 mb-8 max-w-md font-medium leading-relaxed">
              Жасушаның бөліну процесін интерактивті түрде зерттеп, фазаларды визуалды түрде бақылаңыз.
            </p>
            <button 
              onClick={() => setRoute('courses')}
              className={`px-8 py-4 text-white rounded-2xl font-bold shadow-lg transition-all active:scale-95 flex items-center gap-3 w-fit ${
                courseProgress.mitosis ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200' : 'bg-[#6366F1] hover:bg-indigo-700 shadow-indigo-200'
              }`}
            >
              <PlayCircle className="w-5 h-5" />
              {courseProgress.mitosis ? 'Сабақты қайта қарау' : 'Жалғастыру'}
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Target className="w-6 h-6 text-[#10B981]" /> Жалпы прогресс
          </h3>
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="relative w-40 h-40 flex items-center justify-center rounded-full bg-slate-50 mb-6 shadow-inner">
               <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="70" className="stroke-slate-200" strokeWidth="12" fill="none" />
                  <circle cx="80" cy="80" r="70" className="stroke-[#10B981] transition-all duration-1000 ease-out" strokeWidth="12" fill="none" strokeDasharray="440" strokeDashoffset={dashOffset} strokeLinecap="round" />
               </svg>
               <div className="text-center relative z-10">
                 <span className="text-4xl font-extrabold text-slate-900">{totalProgress}%</span>
               </div>
            </div>
            <div className="w-full flex justify-between px-4 text-center mt-auto">
              <div>
                <p className="text-slate-500 text-sm font-semibold mb-1">Сабақтар</p>
                <p className="text-xl font-extrabold text-slate-900">{courseCompleted}/{totalCourses}</p>
              </div>
              <div className="w-px bg-slate-200"></div>
              <div>
                <p className="text-slate-500 text-sm font-semibold mb-1">Ұпайлар</p>
                <p className="text-xl font-extrabold text-slate-900 flex items-center gap-1 justify-center">
                  <Trophy className="w-4 h-4 text-yellow-500" /> {userProfile?.xp || 0}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Tasks */}
      <div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-6">Менің тапсырмаларым</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TaskItem title="1. Сәйкестендіру" completed={tasksCompleted.task1} onClick={() => setRoute('tasks')} />
          <TaskItem title="2. Дұрыс / Бұрыс" completed={tasksCompleted.task2} onClick={() => setRoute('tasks')} />
          <TaskItem title="3. Сурет бойынша фазаны анықтау" completed={tasksCompleted.task3} onClick={() => setRoute('tasks')} />
          <TaskItem title="4. Митоз фазаларын бақылау" completed={tasksCompleted.task4} onClick={() => setRoute('tasks')} />
          <TaskItem title="5. Мейоз фазаларын белгілеу" completed={tasksCompleted.task5} onClick={() => setRoute('tasks')} />
          <TaskItem title="6. Салыстыру кестесін толтыру" completed={tasksCompleted.task6} onClick={() => setRoute('tasks')} />
        </div>
      </div>
    </div>
  );
}

function TaskItem({ title, completed, onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`p-5 rounded-2xl border-2 flex items-center gap-4 cursor-pointer transition-all ${
        completed 
          ? 'bg-[#10B981]/5 border-[#10B981]/20' 
          : 'bg-white border-slate-100 hover:border-[#6366F1]/30 hover:shadow-md'
      }`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
        completed ? 'bg-[#10B981] text-white' : 'bg-slate-100 text-slate-400'
      }`}>
        <CheckSquare className="w-4 h-4" />
      </div>
      <span className={`font-bold ${completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
        {title}
      </span>
    </div>
  );
}
