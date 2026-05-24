import React, { useState } from 'react';
import { CheckSquare, CheckCircle2, XCircle, ImageIcon } from 'lucide-react';

export default function Tasks({ tasksCompleted, setTasksCompleted, setUserProfile }) {
  
  // --- NEW TASKS ---
  // Task 1: Matching (Сопоставление)
  const [t1Answers, setT1Answers] = useState({ mit: '', mei: '', chr: '', cyt: '' });
  const [t1Status, setT1Status] = useState(null);

  // Task 2: True/False
  const [t2Answers, setT2Answers] = useState({ q1: null, q2: null, q3: null, q4: null });
  const [t2Status, setT2Status] = useState(null);

  // Task 3: Pictures
  const [t3Answers, setT3Answers] = useState({ p1: '', p2: '', p3: '', p4: '' });
  const [t3Status, setT3Status] = useState(null);

  // --- OLD TASKS (Now 4, 5, 6) ---
  // Task 4: Order
  const [t4Answers, setT4Answers] = useState({ 1: '', 2: '', 3: '', 4: '' });
  const [t4Status, setT4Status] = useState(null); 
  
  // Task 5: Checkboxes
  const [t5Answers, setT5Answers] = useState({
    m1_pro: false, m1_meta: false, m1_ana: false, m1_telo: false,
    m2_pro: false, m2_meta: false, m2_ana: false, m2_telo: false,
  });
  const [t5Status, setT5Status] = useState(null);

  // Task 6: Table
  const [t6Answers, setT6Answers] = useState({
    r1_mit: '', r1_mei: '',
    r2_mit: '', r2_mei: '',
    r3_mit: '', r3_mei: '',
  });
  const [t6Status, setT6Status] = useState(null);


  // --- HANDLERS ---
  const handleCheckT1 = () => {
    // D, B, C, A
    const isCorrect = t1Answers.mit === 'D' && t1Answers.mei === 'B' && t1Answers.chr === 'C' && t1Answers.cyt === 'A';
    setT1Status(isCorrect ? 'success' : 'error');
    if (isCorrect && !tasksCompleted.task1) {
      setTasksCompleted(p => ({ ...p, task1: true }));
      setUserProfile(p => ({ ...p, xp: p.xp + 20 }));
    }
  };

  const handleCheckT2 = () => {
    // T, F, T, T
    const isCorrect = t2Answers.q1 === true && t2Answers.q2 === false && t2Answers.q3 === true && t2Answers.q4 === true;
    setT2Status(isCorrect ? 'success' : 'error');
    if (isCorrect && !tasksCompleted.task2) {
      setTasksCompleted(p => ({ ...p, task2: true }));
      setUserProfile(p => ({ ...p, xp: p.xp + 20 }));
    }
  };

  const handleCheckT3 = () => {
    // Expect: Профаза, Метафаза, Анафаза, Телофаза (for simplicity of testing)
    const isCorrect = t3Answers.p1 === 'Профаза' && t3Answers.p2 === 'Метафаза' && t3Answers.p3 === 'Анафаза' && t3Answers.p4 === 'Телофаза';
    setT3Status(isCorrect ? 'success' : 'error');
    if (isCorrect && !tasksCompleted.task3) {
      setTasksCompleted(p => ({ ...p, task3: true }));
      setUserProfile(p => ({ ...p, xp: p.xp + 20 }));
    }
  };

  const handleCheckT4 = () => {
    const isCorrect = t4Answers[1] === 'Профаза' && t4Answers[2] === 'Метафаза' && t4Answers[3] === 'Анафаза' && t4Answers[4] === 'Телофаза';
    setT4Status(isCorrect ? 'success' : 'error');
    if (isCorrect && !tasksCompleted.task4) {
      setTasksCompleted(p => ({ ...p, task4: true }));
      setUserProfile(p => ({ ...p, xp: p.xp + 20 }));
    }
  };

  const handleCheckT5 = () => {
    const isCorrect = Object.values(t5Answers).every(v => v === true);
    setT5Status(isCorrect ? 'success' : 'error');
    if (isCorrect && !tasksCompleted.task5) {
      setTasksCompleted(p => ({ ...p, task5: true }));
      setUserProfile(p => ({ ...p, xp: p.xp + 20 }));
    }
  };

  const handleCheckT6 = () => {
    const isCorrect = 
      t6Answers.r1_mit.trim() === '1' && t6Answers.r1_mei.trim() === '2' &&
      t6Answers.r2_mit.trim() === '2' && t6Answers.r2_mei.trim() === '4' &&
      t6Answers.r3_mit.trim().toLowerCase() === 'сақталады' && t6Answers.r3_mei.trim().toLowerCase() === 'екі есе азаяды';
    
    setT6Status(isCorrect ? 'success' : 'error');
    if (isCorrect && !tasksCompleted.task6) {
      setTasksCompleted(p => ({ ...p, task6: true }));
      setUserProfile(p => ({ ...p, xp: p.xp + 30 }));
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      <div>
        <span className="inline-block px-4 py-1.5 bg-indigo-50 text-[#6366F1] font-bold text-sm rounded-full mb-4">Практика</span>
        <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Біліміңді бекіт 🧠</h2>
        <p className="mt-4 text-xl text-slate-500 font-medium max-w-2xl">Бейнесабақтан алған біліміңізді тәжірибеде қолданып көріңіз.</p>
      </div>

      {/* Task 1: Matching */}
      <TaskCard title="1-тапсырма. Сәйкестендір" subtitle="Берілген ұғымдарды дұрыс анықтамамен сәйкестендір.">
        <div className="grid grid-cols-1 gap-4 mb-6">
          {[
            { id: 'mit', term: 'Митоз' },
            { id: 'mei', term: 'Мейоз' },
            { id: 'chr', term: 'Хромосома' },
            { id: 'cyt', term: 'Цитокинез' }
          ].map(item => (
            <div key={item.id} className={`flex flex-col md:flex-row md:items-center gap-4 p-5 rounded-2xl border-2 transition-all ${
               t1Status === 'error' ? 'border-red-200 bg-red-50' : 
               t1Status === 'success' ? 'border-emerald-200 bg-emerald-50' : 
               'bg-slate-50 border-slate-100 hover:border-[#6366F1]/30 hover:shadow-sm'
            }`}>
              <div className="md:w-1/3 font-extrabold text-lg text-slate-800">{item.term}</div>
              <select 
                value={t1Answers[item.id]}
                onChange={e => { setT1Answers({...t1Answers, [item.id]: e.target.value}); setT1Status(null); }}
                className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 outline-none text-slate-700 font-bold cursor-pointer hover:border-[#6366F1] focus:border-[#6366F1] focus:ring-4 focus:ring-indigo-500/20 transition-all shadow-sm"
              >
                <option value="">Таңдау...</option>
                <option value="A">A — Жасуша цитоплазмасының бөлінуі</option>
                <option value="B">B — Жыныс жасушаларының түзілуі</option>
                <option value="C">C — Генетикалық ақпарат сақтайтын құрылым</option>
                <option value="D">D — Дене жасушаларының бөлінуі</option>
              </select>
            </div>
          ))}
        </div>
        <CheckButton onClick={handleCheckT1} status={t1Status} completed={tasksCompleted.task1} />
      </TaskCard>

      {/* Task 2: True/False */}
      <TaskCard title="2-тапсырма. Дұрыс немесе Бұрыс" subtitle="Тұжырымдардың дұрыстығын анықтаңыз.">
        <div className="space-y-4 mb-6">
          {[
            { id: 'q1', text: '1. Митоз нәтижесінде 2 жасуша түзіледі' },
            { id: 'q2', text: '2. Мейоз кезінде хромосома саны екі есе артады' },
            { id: 'q3', text: '3. Митоз өсу процесіне қатысады' },
            { id: 'q4', text: '4. Мейоз жыныс жасушаларын түзеді' }
          ].map(q => (
            <div key={q.id} className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl border-2 transition-all ${
               t2Status === 'error' ? 'border-red-200 bg-red-50' : 
               t2Status === 'success' ? 'border-emerald-200 bg-emerald-50' : 
               'bg-slate-50 border-slate-100 hover:border-[#6366F1]/30 hover:shadow-sm'
            }`}>
              <span className="font-bold text-slate-800 flex-1">{q.text}</span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => { setT2Answers({...t2Answers, [q.id]: true}); setT2Status(null); }}
                  className={`px-6 py-2.5 rounded-xl font-bold transition-all ${
                    t2Answers[q.id] === true 
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200' 
                      : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-emerald-400 hover:text-emerald-600'
                  }`}
                >
                  Дұрыс
                </button>
                <button 
                  onClick={() => { setT2Answers({...t2Answers, [q.id]: false}); setT2Status(null); }}
                  className={`px-6 py-2.5 rounded-xl font-bold transition-all ${
                    t2Answers[q.id] === false 
                      ? 'bg-red-500 text-white shadow-md shadow-red-200' 
                      : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-red-400 hover:text-red-600'
                  }`}
                >
                  Бұрыс
                </button>
              </div>
            </div>
          ))}
        </div>
        <CheckButton onClick={handleCheckT2} status={t2Status} completed={tasksCompleted.task2} />
      </TaskCard>

      {/* Task 3: Pictures */}
      <TaskCard title="3-тапсырма. Сурет бойынша фазаны анықта" subtitle="Суретте көрсетілген жасушаның фазасын табыңыз.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {[
            { id: 'p1', img: '/phases/prophase.jpg' },
            { id: 'p2', img: '/phases/metaphase.jpg' },
            { id: 'p3', img: '/phases/anaphase.jpg' },
            { id: 'p4', img: '/phases/telophase.jpg' }
          ].map((item, idx) => (
            <div key={item.id} className={`p-4 rounded-3xl border-2 transition-all flex flex-col gap-4 ${
               t3Status === 'error' ? 'border-red-200 bg-red-50' : 
               t3Status === 'success' ? 'border-emerald-200 bg-emerald-50' : 
               'bg-slate-50 border-slate-100 hover:border-[#6366F1]/30 hover:shadow-sm'
            }`}>
              <div className="h-40 w-full bg-white rounded-2xl overflow-hidden relative group border border-slate-200 shadow-sm flex items-center justify-center">
                <img src={item.img} alt="Фаза" className="w-full h-full object-contain p-2" onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.png'; e.target.style.objectFit = 'cover'; e.target.style.padding = '0'; }} />
              </div>
              <select 
                value={t3Answers[item.id]}
                onChange={e => { setT3Answers({...t3Answers, [item.id]: e.target.value}); setT3Status(null); }}
                className="w-full bg-white border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none text-slate-700 font-bold cursor-pointer hover:border-[#6366F1] focus:border-[#6366F1] focus:ring-4 focus:ring-indigo-500/20 transition-all shadow-sm"
              >
                <option value="">Таңдау...</option>
                <option value="Профаза">Профаза</option>
                <option value="Метафаза">Метафаза</option>
                <option value="Анафаза">Анафаза</option>
                <option value="Телофаза">Телофаза</option>
              </select>
            </div>
          ))}
        </div>
        <CheckButton onClick={handleCheckT3} status={t3Status} completed={tasksCompleted.task3} />
      </TaskCard>


      {/* Task 4: Old Task 1 */}
      <TaskCard title="4-тапсырма. Митоз фазаларын анықтау" subtitle="Фазаларды дұрыс ретпен орналастыр.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {[1,2,3,4].map(num => (
            <div key={num} className={`flex items-center gap-5 p-5 rounded-2xl border-2 transition-all ${
               t4Status === 'error' ? 'border-red-200 bg-red-50' : 
               t4Status === 'success' ? 'border-emerald-200 bg-emerald-50' : 
               'bg-slate-50 border-slate-100 hover:border-[#6366F1]/30 hover:shadow-sm'
            }`}>
              <div className="w-12 h-12 flex items-center justify-center bg-white text-slate-700 rounded-2xl font-black text-xl shadow-sm">{num}</div>
              <select 
                value={t4Answers[num]}
                onChange={e => { setT4Answers({...t4Answers, [num]: e.target.value}); setT4Status(null); }}
                className="flex-1 bg-transparent border-none px-2 py-2 outline-none text-slate-700 font-bold cursor-pointer text-lg"
              >
                <option value="">Таңдау...</option>
                <option value="Профаза">Профаза</option>
                <option value="Метафаза">Метафаза</option>
                <option value="Анафаза">Анафаза</option>
                <option value="Телофаза">Телофаза</option>
              </select>
            </div>
          ))}
        </div>
        <CheckButton onClick={handleCheckT4} status={t4Status} completed={tasksCompleted.task4} />
      </TaskCard>

      {/* Task 5: Old Task 2 */}
      <TaskCard title="5-тапсырма. Мейоз фазаларын анықтау" subtitle="Мейоз I және II бөліну ретін белгілеңіз (барлығын таңдаңыз).">
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-6">
          {['Мейоз I', 'Мейоз II'].map((stage, sIdx) => (
             <div key={stage} className={`p-6 rounded-3xl border-2 transition-colors ${
               t5Status === 'error' ? 'border-red-200 bg-red-50' : 
               t5Status === 'success' ? 'border-emerald-200 bg-emerald-50' : 
               'bg-slate-50 border-slate-100'
             }`}>
                <h4 className="font-extrabold text-xl mb-5 text-[#6366F1] flex items-center gap-3">
                  <div className="p-2 bg-white rounded-xl shadow-sm"><CheckSquare className="w-5 h-5" /></div>
                  {stage}
                </h4>
                <div className="flex flex-col gap-3">
                    {['Профаза', 'Метафаза', 'Анафаза', 'Телофаза'].map((phase, pIdx) => {
                       const key = sIdx === 0 ? `m1_${phase.toLowerCase().slice(0,4)}` : `m2_${phase.toLowerCase().slice(0,4)}`;
                       return (
                         <label key={phase} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/50 cursor-pointer transition-all">
                            <input 
                              type="checkbox" 
                              checked={t5Answers[key]}
                              onChange={e => { setT5Answers({...t5Answers, [key]: e.target.checked}); setT5Status(null); }}
                              className="w-6 h-6 text-[#6366F1] rounded-lg border-slate-300 focus:ring-[#6366F1]" 
                            /> 
                            <span className="font-bold text-slate-700">{phase} {stage.split(' ')[1]}</span>
                         </label>
                       )
                    })}
                </div>
             </div>
          ))}
         </div>
         <CheckButton onClick={handleCheckT5} status={t5Status} completed={tasksCompleted.task5} />
      </TaskCard>

      {/* Task 6: Old Task 3 */}
      <TaskCard title="6-тапсырма. Екі фазаны салыстыру" subtitle="Төмендегі кестені толтырыңыз (1, 2, 4, сақталады, екі есе азаяды).">
         <div className={`overflow-x-auto rounded-3xl border-2 shadow-sm mb-6 ${
               t6Status === 'error' ? 'border-red-200' : 
               t6Status === 'success' ? 'border-emerald-200' : 
               'border-slate-100'
         }`}>
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50">
                  <th className="p-5 font-extrabold text-slate-700 uppercase tracking-wider text-sm w-1/3">Белгісі</th>
                  <th className="p-5 font-extrabold text-slate-700 uppercase tracking-wider text-sm w-1/3 border-l border-slate-200">Митоз</th>
                  <th className="p-5 font-extrabold text-slate-700 uppercase tracking-wider text-sm w-1/3 border-l border-slate-200">Мейоз</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                <tr className="transition-colors hover:bg-slate-50/50">
                  <td className="p-5 font-bold text-slate-800">Неше рет бөлінеді?</td>
                  <td className="p-4 border-l border-slate-100"><Input val={t6Answers.r1_mit} setVal={v => {setT6Answers({...t6Answers, r1_mit: v}); setT6Status(null)}} ph="1 немесе 2" /></td>
                  <td className="p-4 border-l border-slate-100"><Input val={t6Answers.r1_mei} setVal={v => {setT6Answers({...t6Answers, r1_mei: v}); setT6Status(null)}} ph="1 немесе 2" /></td>
                </tr>
                <tr className="transition-colors hover:bg-slate-50/50">
                  <td className="p-5 font-bold text-slate-800">Неше жасуша түзіледі?</td>
                  <td className="p-4 border-l border-slate-100"><Input val={t6Answers.r2_mit} setVal={v => {setT6Answers({...t6Answers, r2_mit: v}); setT6Status(null)}} ph="2 немесе 4" /></td>
                  <td className="p-4 border-l border-slate-100"><Input val={t6Answers.r2_mei} setVal={v => {setT6Answers({...t6Answers, r2_mei: v}); setT6Status(null)}} ph="2 немесе 4" /></td>
                </tr>
                <tr className="transition-colors hover:bg-slate-50/50">
                  <td className="p-5 font-bold text-slate-800">Хромосома саны</td>
                  <td className="p-4 border-l border-slate-100"><Input val={t6Answers.r3_mit} setVal={v => {setT6Answers({...t6Answers, r3_mit: v}); setT6Status(null)}} ph="сақталады" /></td>
                  <td className="p-4 border-l border-slate-100"><Input val={t6Answers.r3_mei} setVal={v => {setT6Answers({...t6Answers, r3_mei: v}); setT6Status(null)}} ph="екі есе азаяды" /></td>
                </tr>
              </tbody>
            </table>
         </div>
         <CheckButton onClick={handleCheckT6} status={t6Status} completed={tasksCompleted.task6} />
      </TaskCard>
    </div>
  );
}

function Input({ val, setVal, ph }) {
  return (
    <input 
      type="text" 
      placeholder={ph} 
      value={val}
      onChange={e => setVal(e.target.value)}
      className="w-full border-2 border-slate-100 rounded-xl p-3 bg-slate-50 focus:bg-white focus:border-[#6366F1] focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900" 
    />
  )
}

function TaskCard({ title, subtitle, children }) {
  return (
    <div className="bg-white p-8 md:p-10 rounded-[40px] shadow-sm border border-slate-100">
      <h3 className="text-2xl font-extrabold mb-2 text-slate-900">{title}</h3>
      <p className="text-slate-500 font-medium mb-8">{subtitle}</p>
      {children}
    </div>
  )
}

function CheckButton({ onClick, status, completed }) {
  return (
    <div className="flex items-center gap-4">
      <button 
        onClick={onClick}
        disabled={completed}
        className={`px-8 py-4 font-bold rounded-2xl transition-all flex items-center gap-2 ${
          completed 
            ? 'bg-emerald-100 text-emerald-600 cursor-not-allowed'
            : 'bg-[#6366F1] hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 active:scale-95'
        }`}
      >
        {completed ? 'Орындалды' : 'Тексеру'}
      </button>
      
      {status === 'success' && !completed && (
        <div className="flex items-center gap-2 text-emerald-600 font-bold animate-fade-in">
          <CheckCircle2 className="w-6 h-6" /> Дұрыс! (+20 XP)
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-500 font-bold animate-fade-in">
           <XCircle className="w-6 h-6" /> Қате бар, қайта тексеріңіз.
        </div>
      )}
    </div>
  )
}
