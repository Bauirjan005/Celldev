import React, { useState } from 'react';
import { PlayCircle, FileText, CheckCircle2, ChevronLeft } from 'lucide-react';

export default function Courses({ courseProgress, setCourseProgress, setUserProfile }) {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const coursesList = [
    {
      id: 'mitosis',
      title: 'Жасуша бөлінуі: Митоз және Мейоз',
      description: 'Митоз және мейоз процестерін бейнесабақ арқылы үйреніңіз.',
      duration: '15 мин',
      lessons: 2,
      completed: courseProgress.mitosis
    },
    {
      id: 'dna',
      title: 'ДНҚ құрылымы және қызметі',
      description: 'ДНҚ молекуласының құпияларын ашамыз.',
      duration: '20 мин',
      lessons: 3,
      completed: courseProgress.dna
    },
    {
      id: 'genetics',
      title: 'Генетика негіздері',
      description: 'Тұқым қуалаушылық заңдылықтарымен танысу.',
      duration: '35 мин',
      lessons: 4,
      completed: courseProgress.genetics
    }
  ];

  const handleCompleteCourse = () => {
    if (!courseProgress[selectedCourse]) {
      setCourseProgress(prev => ({ ...prev, [selectedCourse]: true }));
      setUserProfile(prev => ({ ...prev, xp: prev.xp + 50 }));
    }
  };

  const renderCourseContent = () => {
    if (selectedCourse === 'mitosis') {
      return (
        <>
          <div className="relative w-full rounded-[32px] overflow-hidden shadow-2xl bg-slate-900 border-4 border-white" style={{ paddingTop: '56.25%' }}>
            <iframe className="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/nfVjH5eRuuQ?si=PYexfm0UN8WYk2E3" title="Жасушаның бөлінуі" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-indigo-50 rounded-2xl text-[#6366F1]"><FileText className="w-8 h-8" /></div>
                <h3 className="font-extrabold text-2xl text-slate-900">Митоз</h3>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">Дене (сомалық) жасушаларының бөлінуі. Нәтижесінде аналық жасушамен бірдей <strong className="text-slate-900">екі</strong> диплоидті жасуша түзіледі.</p>
            </div>
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-50 rounded-2xl text-[#10B981]"><FileText className="w-8 h-8" /></div>
                <h3 className="font-extrabold text-2xl text-slate-900">Мейоз</h3>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">Жыныс жасушаларының (гаметалар) түзілуі. Нәтижесінде хромосома жиынтығы екі есе аз <strong className="text-slate-900">төрт</strong> гаплоидті жасуша түзіледі.</p>
            </div>
          </div>
        </>
      )
    }

    if (selectedCourse === 'dna') {
      return (
        <>
          <div className="relative w-full rounded-[32px] overflow-hidden shadow-2xl bg-slate-900 border-4 border-white flex items-center justify-center text-white" style={{ paddingTop: '56.25%' }}>
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-900 p-8 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4">ДНҚ Молекуласы 🧬</h2>
                <p className="text-blue-200 text-lg">Интерактивті 3D модель (жақында қосылады)</p>
             </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-500"><FileText className="w-8 h-8" /></div>
                <h3 className="font-extrabold text-2xl text-slate-900">Нуклеотидтер</h3>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">ДНҚ 4 түрлі нуклеотидтен тұрады: Аденин (А), Тимин (Т), Гуанин (Г), Цитозин (Ц). Чаргафф ережесі: А=Т, Г=Ц.</p>
            </div>
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-purple-50 rounded-2xl text-purple-500"><FileText className="w-8 h-8" /></div>
                <h3 className="font-extrabold text-2xl text-slate-900">Қос спираль</h3>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">Уотсон мен Крик 1953 жылы ДНҚ-ның қос шиыршық (спираль) құрылымын ашты.</p>
            </div>
          </div>
        </>
      )
    }

    if (selectedCourse === 'genetics') {
      return (
        <>
          <div className="relative w-full rounded-[32px] overflow-hidden shadow-2xl bg-slate-900 border-4 border-white flex items-center justify-center text-white" style={{ paddingTop: '56.25%' }}>
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-green-600 to-emerald-900 p-8 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Мендель Заңдары 🌿</h2>
                <p className="text-emerald-200 text-lg">Тұқым қуалаушылықтың негізгі 3 заңы</p>
             </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-green-50 rounded-2xl text-green-500"><FileText className="w-8 h-8" /></div>
                <h3 className="font-extrabold text-2xl text-slate-900">I және II заң</h3>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">I: Бірінші ұрпақ будандарының біркелкілігі. II: Ажырау заңы (3:1 қатынасында).</p>
            </div>
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-500"><FileText className="w-8 h-8" /></div>
                <h3 className="font-extrabold text-2xl text-slate-900">III заң</h3>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">Тәуелсіз тұқым қуалау заңы. Әртүрлі белгілердің гендері бір-біріне тәуелсіз тұқым қуалайды (9:3:3:1).</p>
            </div>
          </div>
        </>
      )
    }
  }

  if (selectedCourse) {
    const activeCourse = coursesList.find(c => c.id === selectedCourse);
    return (
      <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-10">
        <button 
          onClick={() => setSelectedCourse(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-colors"
        >
          <ChevronLeft className="w-5 h-5" /> Артқа қайту
        </button>

        <div>
          <span className="inline-block px-4 py-1.5 bg-indigo-50 text-[#6366F1] font-bold text-sm rounded-full mb-4">Бейнесабақ / Материал</span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{activeCourse.title}</h1>
        </div>
        
        {renderCourseContent()}

        <div className="flex justify-end mt-8">
           <button 
             onClick={handleCompleteCourse}
             disabled={courseProgress[selectedCourse]}
             className={`px-8 py-4 font-bold rounded-2xl flex items-center gap-3 transition-all ${
               courseProgress[selectedCourse] 
                 ? 'bg-emerald-100 text-emerald-600 cursor-not-allowed' 
                 : 'bg-[#6366F1] hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 active:scale-95'
             }`}
           >
              <CheckCircle2 className="w-5 h-5" /> 
              {courseProgress[selectedCourse] ? 'Сабақ аяқталды' : 'Сабақты аяқтау (+50 XP)'}
           </button>
        </div>
      </div>
    );
  }

  // Course Catalog View
  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-10">
      <div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Курстар каталогы 📚</h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl">Өзіңізге қажетті тақырыпты таңдап, оқуды бастаңыз.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coursesList.map(course => (
          <div 
            key={course.id}
            className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => setSelectedCourse(course.id)}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${course.completed ? 'bg-emerald-50 text-emerald-500' : 'bg-indigo-50 text-[#6366F1]'}`}>
              {course.completed ? <CheckCircle2 className="w-7 h-7" /> : <PlayCircle className="w-7 h-7" />}
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-[#6366F1] transition-colors">{course.title}</h3>
            <p className="text-slate-500 text-sm font-medium mb-6 flex-1">{course.description}</p>
            
            <div className="flex items-center justify-between text-sm font-bold text-slate-400 pt-4 border-t border-slate-100">
               <span>{course.lessons} сабақ</span>
               <span>{course.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
