'use client';
import { Dumbbell, Target, Footprints } from 'lucide-react';

export default function MarathonWidget() {
  return (
    <div className="space-y-6" dir="rtl">
      {/* כרטיס ראשי */}
      <div className="p-10 rounded-[3rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500 rounded-lg text-white">
              <Target size={20} />
            </div>
            <span className="text-sm font-black uppercase tracking-widest opacity-70">Training Plan</span>
          </div>
          <h3 className="text-4xl font-black italic">חצי מרתון: 21.1 ק"מ</h3>
          <p className="text-lg font-bold text-blue-400 mt-2">ציוד: Altra Paradigm 8 / Torin 8</p>
        </div>
        <Dumbbell size={200} className="absolute -left-10 -bottom-10 opacity-10 rotate-12" />
      </div>

      {/* מדדי ביצוע */}
      <div className="grid grid-cols-3 gap-6">
        {[
          { label: 'נפח שבועי', val: '45 ק"מ', icon: <Footprints className="text-blue-500" /> },
          { label: 'ריצה ארוכה', val: '15 ק"מ', icon: <Target className="text-red-500" /> },
          { label: 'ימי מנוחה', val: '2 בשבוע', icon: <div className="w-2 h-2 rounded-full bg-green-500" /> }
        ].map((item, i) => (
          <div key={i} className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center text-center">
            <div className="mb-3">{item.icon}</div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">{item.label}</p>
            <p className="text-2xl font-black text-slate-900 mt-1">{item.val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}