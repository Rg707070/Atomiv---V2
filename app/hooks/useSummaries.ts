import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
export function useSummaries() {
  const [summaries, setSummaries] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // בדיקת משתמש מחובר
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  // משיכת נתונים וסנכרון בזמן אמת
  useEffect(() => {
    if (!user) return;

    const fetchSummaries = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('summaries')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) console.error("Error fetching:", error);
      else setSummaries(data || []);
      setLoading(false);
    };

    fetchSummaries();

    const channel = supabase
      .channel(`summaries_${user.id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'summaries', filter: `user_id=eq.${user.id}` },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setSummaries(prev => [payload.new, ...prev]);
          }
          if (payload.eventType === 'DELETE') {
            setSummaries(prev => prev.filter(s => s.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const addSummary = async (category: string, text: string) => {
    if (!user) return { error: 'No user' };
    const { error } = await supabase
      .from('summaries')
      .insert([{ user_id: user.id, category, text }]);
    return { error };
  };

  const deleteSummary = async (id: string) => {
    const { error } = await supabase
      .from('summaries')
      .delete()
      .eq('id', id);
    return { error };
  };

  return { summaries, addSummary, deleteSummary, loading };
}