'use client';

import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Book, TrendingUp, Dumbbell, Briefcase, 
  CheckSquare, Calendar as CalIcon, Globe, Lock, Heart, Clock, Plus, Trash2
} from 'lucide-react';

// חיבור תקין ל-Supabase
import { supabase } from './lib/supabase';// --- רכיב עזר לתיקיות בסרגל הצד ---
const FolderItem = ({ name, children }: { name: string, children?: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="ms-4">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center gap-2 py-1 text-slate-500 hover:text-blue-600 font-medium transition-colors text-sm"
      >
        <span className="text-[10px] opacity-50">{isOpen ? '▼' : '▶'}</span>
        <span>{name}</span>
      </button>
      {isOpen && <div className="border-r border-slate-100 me-2 pe-2 flex flex-col gap-1">{children}</div>}
    </div>
  );
};

export default function RotemLifeOS() { 
  // --- States ---
  const [activeTab, setActiveTab] = useState('לוח שנה');
  const [isHebrew, setIsHebrew] = useState(true);
  const [time, setTime] = useState(new Date());
  const [quote, setQuote] = useState({ content: "טוען משפט צמיחה...", category: "התבוננות" });
  const [tasks, setTasks] = useState<{id: number, text: string, completed: boolean}[]>([]);
  const [newTaskInput, setNewTaskInput] = useState('');

  // --- אפקטים ---

  // 1. שעון
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. משיכת משפט מ-Supabase
  useEffect(() => {
    async function getQuote() {
      try {
        const { data, error } = await supabase
          .from('wisdom_quotes')
          .select('content, category')
          .limit(1)
          .maybeSingle();

        if (data && !error) {
          setQuote({ content: data.content, category: data.category });
        }
      } catch (err) {
        console.error("Connection error:", err);
      }
    }
    getQuote();
  }, []);

  // --- פונקציות ניהול משימות ---
  const addTask = () => {
    if (!newTaskInput.trim()) return;
    const newTask = { id: Date.now(), text: newTaskInput, completed: false };
    setTasks([newTask, ...tasks]);
    setNewTaskInput('');
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const menu = [
    { id: 'לוח שנה', icon: <CalIcon size={20} />, label: isHebrew ? 'לוח שנה' : 'Calendar' },
    { id: 'השקעות', icon: <TrendingUp size={20} />, label: isHebrew ? 'השקעות' : 'Investments' },
    { id: 'לימודי קודש', icon: <Book size={20} />, label: isHebrew ? 'לימודי קודש' : 'Torah' },
    { id: 'ספורט', icon: <Dumbbell size={20} />, label: isHebrew ? 'ספורט' : 'Sport' },
    { id: 'משימות', icon: <CheckSquare size={20} />, label: isHebrew ? 'משימות' : 'Tasks' },
  ];

  return (
    <div className={`min-h-screen flex ${isHebrew ? 'flex-row' : 'flex-row-reverse'} bg-[#F8FAFC]`} dir={isHebrew ? 'rtl' : 'ltr'}>
      
      {/* Sidebar */}
      <aside className="w-72 bg-white border-x p-6 flex flex-col shadow-sm z-10">
        <div className="mb-10">
          <h1 className="text-2xl font-black text-blue-600 tracking-tighter uppercase">Growth</h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Personal Performance System</p>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto">
          {menu.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-bold transition-all ${
                  activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {item.icon} <span>{item.label}</span>
              </button>
              
              {item.id === 'השקעות' && activeTab === 'השקעות' && (
                <div className="mt-2 border-r-2 border-blue-50 mr-4">
                  <FolderItem name={isHebrew ? "מניות ארה״ב" : "US Stocks"}>
                    <button className="text-xs text-slate-400 py-1 hover:text-blue-500 transition-colors">Large Cap Tracker</button>
                  </FolderItem>
                  <FolderItem name={isHebrew ? "קריפטו" : "Crypto"} />
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="pt-6 border-t space-y-3">
          <button onClick={() => setIsHebrew(!isHebrew)} className="flex items-center gap-3 text-slate-400 font-bold text-sm w-full px-4 hover:text-blue-600 transition-colors">
            <Globe size={18} /> {isHebrew ? 'English' : 'עברית'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">{activeTab}</h2>
            
            {/* Wisdom Bar */}
            <div className="mt-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50 max-w-2xl backdrop-blur-sm">
              <p className="text-blue-900 font-semibold text-sm italic leading-relaxed">
                "{quote.content}"
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-1 w-1 bg-blue-400 rounded-full"></div>
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">— {quote.category}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-400 font-medium mt-4">
              <Clock size={16} />
              <span suppressHydrationWarning>{time.toLocaleTimeString(isHebrew ? 'he-IL' : 'en-US')}</span>
            </div>
          </div>
          
          <button 
            onClick={() => setActiveTab('משימות')}
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={20} /> {isHebrew ? 'משימה חדשה' : 'New Task'}
          </button>
        </header>

        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab} 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-[2.5rem] p-8 shadow-sm border min-h-[600px]"
          >
            {/* משימות - עובד ומשודרג */}
            {activeTab === 'משימות' && (
              <div className="max-w-2xl mx-auto">
                <div className="flex gap-2 mb-8">
                  <input 
                    value={newTaskInput}
                    onChange={(e) => setNewTaskInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTask()}
                    placeholder={isHebrew ? "מה המשימה הבאה?" : "What's next?"}
                    className="flex-1 p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 ring-blue-100 shadow-inner"
                  />
                  <button onClick={addTask} className="bg-blue-600 text-white px-8 rounded-2xl font-bold hover:bg-blue-700 transition-colors">הוסף</button>
                </div>

                <div className="space-y-3">
                  {tasks.map(task => (
                    <div key={task.id} className="flex items-center justify-between p-4 bg-white border rounded-2xl hover:border-blue-200 transition-all group shadow-sm">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} className="w-5 h-5 rounded-full border-slate-300 cursor-pointer" />
                        <span className={`font-medium ${task.completed ? 'line-through text-slate-300' : 'text-slate-700'}`}>{task.text}</span>
                      </div>
                      <button onClick={() => deleteTask(task.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                  {tasks.length === 0 && (
                    <div className="text-center py-20 text-slate-400">
                       <p className="text-lg font-medium">אין משימות פתוחות.</p>
                       <p className="text-sm">זה הזמן להתמקד בצמיחה אישית!</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* לוח שנה */}
            {activeTab === 'לוח שנה' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <Calendar className="w-full border-none shadow-none font-sans rounded-2xl p-4" />
                </div>
                <div className="bg-slate-50 rounded-3xl p-6 border border-dashed border-slate-200 flex flex-col justify-center items-center text-center">
                   <Heart className="text-blue-200 mb-4" size={40} />
                   <h4 className="font-bold text-slate-800 mb-2 text-center">סיכום היום</h4>
                   <p className="text-sm text-slate-400 text-center">המערכת מוכנה לניהול הלו"ז הצבאי שלך (06:00 - 20:20).</p>
                </div>
              </div>
            )}

            {/* השקעות */}
            {activeTab === 'השקעות' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
                <div className="lg:col-span-2 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
                  <iframe src="https://www.tradingview.com/chart/" className="w-full h-full border-none" />
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl flex flex-col gap-4">
                  <h3 className="font-bold text-slate-800 text-center">Trade Monitor</h3>
                  <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-xs text-slate-400 font-bold uppercase text-center">Market Cap Strategy</p>
                    <p className="font-bold text-blue-600 text-center">$10B+ Large Cap Focus</p>
                  </div>
                  <button className="mt-auto w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 shadow-md active:scale-95 transition-all">
                    LOG NEW TRADE
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}