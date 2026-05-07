'use client';
import { CheckCircle2, Languages, BookOpen, TrendingUp } from 'lucide-react';

const habits = [
  { id: 1, text: "תרגול ספרדית (תוכנית חצי שנה)", icon: <Languages size={18}/>, color: "bg-orange-50 text-orange-600" },
  { id: 2, text: "קריאה מ-3 ספרים (20 דק' כל אחד)", icon: <BookOpen size={18}/>, color: "bg-purple-50 text-purple-600" },
  { id: 3, text: "סקירת מניות טרנד עולה", icon: <TrendingUp size={18}/>, color: "bg-blue-50 text-blue-600" }
];

export default function HabitTracker() {
  return (
    <div className="max-w-3xl space-y-4">
      <h3 className="text-xl font-black text-slate-900 mb-6">מערכת הרגלים (Atomic Mode)</h3>
      {habits.map((habit) => (
        <div key={habit.id} className="group flex items-center justify-between p-6 bg-white border border-slate-100 rounded-[2rem] hover:shadow-xl hover:border-blue-500 transition-all cursor-pointer">
          <div className="flex items-center gap-6">
            <div className={`p-4 rounded-2xl ${habit.color} transition-transform group-hover:scale-110`}>
              {habit.icon}
            </div>
            <span className="text-xl font-bold text-slate-700">{habit.text}</span>
          </div>
          <CheckCircle2 size={30} className="text-slate-100 group-hover:text-green-500 transition-colors" />
        </div>
      ))}
    </div>
  );
}