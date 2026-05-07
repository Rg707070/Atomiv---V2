'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ייבוא לוח שנה (לפי image_cbf65d.jpg)
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

// מניעת התנגשות שמות עם CalIcon
import { 
  TrendingUp, Dumbbell, CheckSquare, Calendar as CalIcon, 
  Settings, X, Zap, BookOpen, Languages, LayoutGrid, Clock
} from 'lucide-react';

// ייבוא קומפוננטות מהתיקייה שיצרת (image_cc4bd5.jpg)
import TradingWidget from './components/TradingWidget';
import MarathonWidget from './components/MarathonWidget';
import HabitTracker from './components/HabitTracker';
import TorahStudies from './components/TorahStudies';

export default function GrowthOS() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [time, setTime] = useState(new Date());

  // החזרת ה-States שנמחקו בתמונה האחרונה
  const [quote] = useState({ content: "ניצחון הוא הרגל, לא אירוע חד פעמי." });
  const [tasks, setTasks] = useState([
    { id: 1, text: "אימון ריצת נפח (Altra)", completed: false },
    { id: 2, text: "סקירת מניות Large-Cap", completed: false },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'דאשבורד', icon: <LayoutGrid size={20}/> },
    { id: 'schedule', label: 'לו"ז צבאי', icon: <Clock size={20}/> },
  { id: 'torah', label: 'לימודי קודש', icon: <BookOpen size={20}/> },
    { id: 'trading', label: 'שוק ההון', icon: <TrendingUp size={20}/> },
    { id: 'marathon', label: 'אימוני ריצה', icon: <Dumbbell size={20}/> },
    { id: 'spanish', label: 'לימוד ספרדית', icon: <Languages size={20}/> },
    { id: 'reading', label: 'ספרייה (3/14)', icon: <BookOpen size={20}/> },
  ];

  return (
    <div className="min-h-screen flex bg-[#F9FAFB] text-slate-900 font-sans overflow-hidden" dir="rtl">
      
      {/* Sidebar ימני */}
      <aside className="w-72 bg-white border-l border-slate-200 p-6 flex flex-col fixed h-full right-0 z-20 shadow-sm">
        <div className="mb-10 px-4 flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg">
            <Zap size={20} className="text-white" fill="white" />
          </div>
          <h1 className="text-xl font-black tracking-tight text-slate-900 italic">GROWTH<span className="text-blue-600">OS</span></h1>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === item.id ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-5 bg-slate-50 rounded-[2rem] border border-slate-100 text-center font-mono">
          <p className="text-2xl font-black text-slate-800 italic">
            {time.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
          </p>
          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-[0.2em]">Military Sync Active</p>
        </div>
      </aside>

      {/* אזור תוכן ראשי */}
      <main className="flex-1 pr-72 p-10 overflow-y-auto bg-[#F9FAFB]">
        <header className="flex justify-between items-center mb-12 max-w-6xl mx-auto">
          <div className="text-right">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">
              {menuItems.find(i => i.id === activeTab)?.label}
            </h2>
            <p className="text-slate-400 font-medium mt-1 uppercase text-[10px] tracking-[0.3em]">Growth Framework v2.0.4</p>
          </div>
          <button className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all">
            <Settings size={20} className="text-slate-400 hover:text-blue-600" />
          </button>
        </header>

        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && (
                 <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-8">
                      <HabitTracker />
                    </div>
                    <div className="col-span-4 p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-xl relative overflow-hidden h-fit text-right">
                        <h3 className="text-lg font-black mb-6 border-b border-white/10 pb-4 italic opacity-60">סטטוס מערכת</h3>
                        <div className="space-y-6 relative z-10">
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest italic">Trading State</p>
                            <p className="text-xl font-bold mt-1 text-green-400 italic">Large-Cap Focus</p>
                          </div>
                          <div className="h-[1px] bg-white/10 w-full" />
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest italic">Half-Marathon Plan</p>
                            <p className="text-2xl font-black mt-2 text-blue-400 italic">21.1 KM</p>
                          </div>
                        </div>
                        <Zap className="absolute -bottom-12 -right-12 text-white opacity-5" size={250} />
                    </div>
                 </div>
              )}

              {activeTab === 'schedule' && (
                <div className="grid grid-cols-12 gap-8 text-right">
                  <div className="col-span-7 space-y-4">
                    {[
                      { t: "06:00", act: "קימה ואימון (Altra Protocol)" },
                      { t: "16:00", act: "מסחר יומי (20 דקות)" },
                      { t: "20:20", act: "סיום לו\"ז צבאי" }
                    ].map((s, i) => (
                      <div key={i} className="flex items-center gap-8 p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm border-r-8 border-r-blue-500">
                        <span className="text-3xl font-black text-blue-600 font-mono italic">{s.t}</span>
                        <div className="w-[2px] h-12 bg-slate-100" />
                        <span className="text-xl font-bold text-slate-700">{s.act}</span>
                      </div>
                    ))}
                  </div>
                  <div className="col-span-5 bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex justify-center items-center overflow-hidden">
                    <Calendar className="border-none font-sans" />
                  </div>
                </div>
              )}

              {/* טאבים נוספים */}
              {activeTab === 'trading' && <TradingWidget />}
              {activeTab === 'marathon' && <MarathonWidget />}
              {activeTab === 'torah' && <TorahStudies />}
              {activeTab === 'spanish' && (
                 <div className="max-w-3xl p-12 bg-white rounded-[3rem] border border-slate-100 shadow-sm text-right">
                    <div className="flex items-center gap-4 mb-10 text-orange-600 justify-end">
                      <h3 className="text-3xl font-black italic">ספרדית: 180 יום</h3>
                      <Languages size={40} />
                    </div>
                    <div className="p-8 bg-orange-50 rounded-3xl border border-orange-100 mb-8">
                      <p className="font-black text-orange-900 text-lg">תרגול יומי: 30-60 דקות</p>
                    </div>
                    <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full w-[25%]" />
                    </div>
                 </div>
              )}

              {activeTab === 'reading' && (
                 <div className="max-w-4xl p-12 bg-white rounded-[3rem] border border-slate-100 shadow-sm text-right">
                    <div className="flex items-center gap-4 mb-10 text-purple-600 justify-end">
                      <h3 className="text-3xl font-black italic underline decoration-purple-200">Atomic Reading (3/14)</h3>
                      <BookOpen size={40} />
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                       {["הרגלים אטומים", "פסיכולוגיה של כסף", "עבודה עמוקה"].map((book, i) => (
                          <div key={i} className="flex items-center justify-between p-8 bg-purple-50 rounded-[2rem] border border-purple-100 hover:scale-[1.01] transition-transform">
                             <span className="text-xs font-black bg-white px-4 py-2 rounded-full text-purple-600 shadow-sm">20 דק' הושלמו</span>
                             <span className="font-black text-purple-900 text-lg italic">{book}</span>
                          </div>
                       ))}
                    </div>
                 </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}