import React, { useState } from 'react';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Tasks from './pages/Tasks';
import Quiz from './pages/Quiz';
import Profile from './pages/Profile';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentRoute, setCurrentRoute] = useState('dashboard');
  
  // Global State
  const [userProfile, setUserProfile] = useState({
    name: 'Асан', // Default, will be overwritten by Auth
    xp: 0,
    badges: ['Бастаушы']
  });
  
  const [courseProgress, setCourseProgress] = useState({
    mitosis: false, 
    dna: false
  });
  
  const [tasksCompleted, setTasksCompleted] = useState({
    task1: false,
    task2: false,
    task3: false,
    task4: false,
    task5: false,
    task6: false
  });
  
  const [quizScore, setQuizScore] = useState(null);

  if (!isAuthenticated) {
    return <Auth onLogin={(name) => {
      setUserProfile(prev => ({ ...prev, name }));
      setIsAuthenticated(true);
    }} />;
  }

  const renderContent = () => {
    switch (currentRoute) {
      case 'dashboard': 
        return <Dashboard 
                  setRoute={setCurrentRoute} 
                  userProfile={userProfile} 
                  courseProgress={courseProgress}
                  tasksCompleted={tasksCompleted}
                  quizScore={quizScore}
               />;
      case 'courses': 
        return <Courses 
                  setCourseProgress={setCourseProgress}
                  courseProgress={courseProgress}
                  setUserProfile={setUserProfile}
               />;
      case 'tasks': 
        return <Tasks 
                  tasksCompleted={tasksCompleted}
                  setTasksCompleted={setTasksCompleted}
                  setUserProfile={setUserProfile}
               />;
      case 'quiz': 
        return <Quiz 
                  quizScore={quizScore}
                  setQuizScore={setQuizScore}
                  setUserProfile={setUserProfile}
               />;
      case 'profile':
        return <Profile 
                  userProfile={userProfile}
                  tasksCompleted={tasksCompleted}
                  courseProgress={courseProgress}
                  quizScore={quizScore}
                  onLogout={() => setIsAuthenticated(false)}
               />;
      default: return <Dashboard setRoute={setCurrentRoute} userProfile={userProfile} courseProgress={courseProgress} tasksCompleted={tasksCompleted} quizScore={quizScore} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden">
      <Sidebar currentRoute={currentRoute} setRoute={setCurrentRoute} onLogout={() => setIsAuthenticated(false)} />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header userProfile={userProfile} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          <div className="max-w-6xl mx-auto pb-10">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
