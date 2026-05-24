import React, { useState } from 'react';
import { CheckCircle2, Check, HelpCircle, XCircle } from 'lucide-react';

export default function Quiz({ quizScore, setQuizScore, setUserProfile }) {
  const [answers, setAnswers] = useState({ q1: '', q2: '', q3: '', q4: '', q5: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);

  const questions = [
    {
      id: 'q1',
      title: 'Митоз нәтижесінде неше жасуша түзіледі?',
      options: ['1', '2', '4'],
      correct: '2'
    },
    {
      id: 'q2',
      title: 'Генетикалық ақпарат сақтайтын құрылым:',
      options: ['Цитоплазма', 'Хромосома', 'Вакуоль'],
      correct: 'Хромосома'
    },
    {
      id: 'q3',
      title: 'Мейоз қандай жасушаларды түзеді?',
      options: ['Дене жасушаларын', 'Жыныс жасушаларын', 'Жүйке жасушаларын'],
      correct: 'Жыныс жасушаларын'
    },
    {
      id: 'q4',
      title: 'Кроссинговер (хромосомалардың айқасуы) қай процесте жүреді?',
      options: ['Митоз', 'Мейоз I', 'Мейоз II'],
      correct: 'Мейоз I'
    },
    {
      id: 'q5',
      title: 'Адамның сау дене жасушасында қанша хромосома бар?',
      options: ['23', '46', '92'],
      correct: '46'
    }
  ];

  const handleSubmit = () => {
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) score += 1;
    });
    
    setCurrentScore(score);
    setIsSubmitted(true);
    
    if (quizScore === null || score > quizScore) {
      setQuizScore(score);
      setUserProfile(p => ({ ...p, xp: p.xp + (score * 50) })); 
    }
  };

  const resetQuiz = () => {
    setAnswers({ q1: '', q2: '', q3: '', q4: '', q5: '' });
    setIsSubmitted(false);
  }

  const isAllAnswered = Object.values(answers).every(ans => ans !== '');

  return (
    <div className="space-y-10 animate-fade-in max-w-3xl mx-auto relative">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-indigo-50 text-[#6366F1] mb-6 shadow-sm border border-indigo-100">
           <HelpCircle className="w-10 h-10" />
        </div>
        <h2 className="text-5xl font-extrabold text-slate-900 tracking-tight">Қорытынды тест</h2>
        <p className="mt-4 text-xl text-slate-500 font-medium">Курс бойынша алған біліміңізді тексеріңіз!</p>
      </div>
      
      <div className="space-y-6">
        {questions.map((q, idx) => {
           const isQAnswered = answers[q.id] !== '';
           const isQCorrect = answers[q.id] === q.correct;
           const showResult = isSubmitted;

           return (
             <div key={q.id} className={`bg-white p-8 md:p-10 rounded-[32px] shadow-sm border-2 transition-all ${
               showResult && isQCorrect ? 'border-emerald-200' :
               showResult && !isQCorrect ? 'border-red-200' : 'border-slate-100'
             }`}>
               <div className="flex items-start justify-between mb-6">
                 <h3 className="font-extrabold text-2xl text-slate-900">
                    <span className="text-[#6366F1] mr-3">{idx + 1}.</span> 
                    {q.title}
                 </h3>
                 {showResult && (
                   isQCorrect ? <CheckCircle2 className="w-8 h-8 text-emerald-500" /> : <XCircle className="w-8 h-8 text-red-500" />
                 )}
               </div>

               <div className="space-y-4">
                 {q.options.map(opt => {
                   const isSelected = answers[q.id] === opt;
                   const isCorrectOption = opt === q.correct;
                   
                   let optionClass = 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50';
                   let circleClass = 'border-slate-300';
                   let textClass = 'text-slate-700';

                   if (isSelected) {
                     optionClass = 'border-[#6366F1] bg-[#6366F1]/5';
                     circleClass = 'border-[#6366F1] bg-[#6366F1]';
                     textClass = 'text-[#6366F1]';
                   }

                   if (showResult) {
                     if (isCorrectOption) {
                       optionClass = 'border-emerald-500 bg-emerald-50';
                       textClass = 'text-emerald-700';
                     } else if (isSelected && !isCorrectOption) {
                       optionClass = 'border-red-500 bg-red-50';
                       textClass = 'text-red-700';
                     } else {
                       optionClass = 'border-slate-100 opacity-50';
                     }
                   }

                   return (
                     <label key={opt} className={`flex items-center gap-5 p-5 rounded-2xl border-2 transition-all ${
                       showResult ? 'cursor-default' : 'cursor-pointer'
                     } ${optionClass}`}>
                       <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${circleClass}`}>
                          {isSelected && <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm"></div>}
                       </div>
                       <input 
                         type="radio" 
                         name={q.id} 
                         value={opt} 
                         checked={isSelected}
                         disabled={showResult}
                         onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}
                         className="hidden" 
                       />
                       <span className={`font-bold text-lg ${textClass}`}>{opt}</span>
                     </label>
                   )
                 })}
               </div>
             </div>
           )
        })}
      </div>

      {!isSubmitted ? (
        <button 
          onClick={handleSubmit}
          disabled={!isAllAnswered}
          className={`w-full py-5 px-8 font-extrabold rounded-3xl shadow-xl transition-all flex justify-center items-center gap-3 text-xl ${
             !isAllAnswered 
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
              : 'bg-[#6366F1] hover:bg-indigo-700 hover:-translate-y-1 hover:shadow-indigo-500/30 text-white active:scale-95'
          }`}
        >
          <Check className="w-7 h-7" />
          Нәтижені тексеру
        </button>
      ) : (
        <button 
          onClick={resetQuiz}
          className="w-full py-5 px-8 font-extrabold rounded-3xl transition-all flex justify-center items-center gap-3 text-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
        >
          Қайта тапсыру
        </button>
      )}

      {/* Success Modal Overlay with Backdrop Blur */}
      {isSubmitted && currentScore === 5 && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
           <div className="bg-white p-10 rounded-[40px] shadow-2xl max-w-sm w-full text-center border border-slate-100 transform scale-100">
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <CheckCircle2 className="w-12 h-12 text-[#10B981]" />
              </div>
              <h3 className="text-3xl font-extrabold text-slate-900 mb-3">Жарайсың! 🎉</h3>
              <p className="text-lg text-slate-500 font-medium mb-8">Сен барлық сұрақтарға дұрыс жауап бердің! (+250 XP)</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-colors"
              >
                Жабу
              </button>
           </div>
         </div>
      )}
    </div>
  );
}
