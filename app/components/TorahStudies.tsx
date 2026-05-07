'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, PenLine, History, Scroll,
  Clock, Save, Trash2, Loader2, Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSummaries } from '../hooks/useSummaries';

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

export default function TorahStudies() {

  const [activeTab, setActiveTab] = useState('dafyomi');

  const [categories, setCategories] = useState([
    { id: 'dafyomi', label: 'דף יומי', icon: <Scroll size={18} /> },
    { id: 'rambam', label: 'רמב"ם יומי', icon: <BookOpen size={18} /> },
    { id: 'mishnah', label: 'משנה יומית', icon: <Clock size={18} /> },
  ]);

  const [newCategory, setNewCategory] = useState('');

  const [sefariaData, setSefariaData] = useState<any>(null);
  const [sefariaLoading, setSefariaLoading] = useState(true);
  const [currentSummary, setCurrentSummary] = useState('');
  const [customRef, setCustomRef] = useState('');

  const {
    summaries = [],
    addSummary,
    deleteSummary,
    loading: dbLoading = false
  } = useSummaries();

  // =========================
  // SEFARIA SAFE FETCH
  // =========================
  useEffect(() => {
    let isMounted = true;

    async function fetchSefaria() {
      try {
        setSefariaLoading(true);

        const res = await fetch('https://www.sefaria.org/api/calendars');

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();

        if (isMounted) setSefariaData(data);

      } catch (err) {
        console.error('Sefaria error:', err);
        if (isMounted) setSefariaData(null);
      } finally {
        if (isMounted) setSefariaLoading(false);
      }
    }

    fetchSefaria();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================
  // CATEGORY MANAGEMENT
  // =========================
  const addCategory = () => {
    if (!newCategory.trim()) return;

    const id = newCategory.toLowerCase().replace(/\s/g, '-');

    setCategories(prev => [
      ...prev,
      {
        id,
        label: newCategory,
        icon: <BookOpen size={18} />
      }
    ]);

    setNewCategory('');
  };

  const removeCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));

    if (activeTab === id) {
      setActiveTab('dafyomi');
    }
  };

  // =========================
  // SAVE
  // =========================
  const handleSave = async () => {
    if (!currentSummary.trim()) return;

    await addSummary(activeTab, currentSummary);
    setCurrentSummary('');
  };

  // =========================
  // FILTER
  // =========================
  const filteredSummaries = useMemo(() => {
    return summaries.filter((s: any) => s?.category === activeTab);
  }, [summaries, activeTab]);

  // =========================
  // GRAPH DATA 📊
  // =========================
  const chartData = useMemo(() => {
    return categories.map(cat => ({
      name: cat.label,
      count: summaries.filter((s: any) => s?.category === cat.id).length
    }));
  }, [categories, summaries]);

  // =========================
  // CURRENT REF
  // =========================
 const getCurrentRef = (): string | null => {

  // 🔥 אם בחרת לימוד ידני
  if (customRef.trim()) {
    return customRef.trim();
  }

  const items = sefariaData?.calendar_items;

  if (!Array.isArray(items)) return null;

  const findItem = (key: string) =>
    items.find((i: any) => i?.title?.en === key);

  switch (activeTab) {

    case 'dafyomi':
      return findItem('Daf Yomi')?.ref || null;

    case 'rambam':
      return findItem('Daily Rambam')?.ref || null;

    case 'mishnah':
      return findItem('Daily Mishnah')?.ref || null;

    default:
      return null;
  }
};
const [textData, setTextData] = useState<string>('');
const [textLoading, setTextLoading] = useState(false);
  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl flex flex-col h-full min-h-[700px]" dir="rtl">

      {/* HEADER */}
      <div className="p-8 border-b border-slate-50 flex justify-between items-center">

        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold ${
                activeTab === cat.id ? 'bg-slate-900 text-white' : 'bg-slate-100'
              }`}
            >
              {cat.label}

              <span
                onClick={(e) => {
                  e.stopPropagation();
                  removeCategory(cat.id);
                }}
                className="text-red-400 ml-2 cursor-pointer"
              >
                <Trash2 size={12} />
              </span>
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="הוסף לימוד"
            className="border px-3 py-1 rounded-xl text-sm"
          />
          <button
            onClick={addCategory}
            className="bg-blue-600 text-white px-3 rounded-xl"
          >
            <Plus size={16} />
          </button>
        </div>

      </div>

      {/* BODY */}
      <div className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-2 gap-10 overflow-y-auto">

        {/* RIGHT */}
        <div className="space-y-6">

          <h2 className="text-3xl font-black">
            {getCurrentRef()}
          </h2>

          <textarea
            value={currentSummary}
            onChange={(e) => setCurrentSummary(e.target.value)}
            className="w-full h-48 border p-4 rounded-2xl"
            placeholder="מה למדת היום?"
          />

          <button
            onClick={handleSave}
            disabled={dbLoading}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2"
          >
            {dbLoading ? <Loader2 className="animate-spin" /> : <Save size={18} />}
            שמור
          </button>

          {/* 📊 GRAPH */}
          <div className="bg-white border rounded-2xl p-4">
            <h3 className="font-black mb-3">התפלגות סיכומים</h3>

            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#0f172a" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* LEFT */}
        <div className="bg-slate-50 p-6 rounded-3xl overflow-hidden flex flex-col">

          <h3 className="font-black mb-4 flex items-center gap-2">
            <History size={18} />
            ארכיון
          </h3>

          <div className="overflow-y-auto space-y-2">

            {filteredSummaries.map((s: any) => (
              <div key={s.id} className="p-3 bg-white rounded-xl flex justify-between">
                <span>{s.text}</span>

                <button
                  onClick={() => deleteSummary(s.id)}
                  className="text-red-500"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}