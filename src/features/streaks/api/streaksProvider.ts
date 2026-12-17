import { supabase } from "@/supabase";
import { Streak } from "@/types/streaks.type";

export async function getStreak(id: string): Promise<Streak> {
  const { data, error } = await supabase
    .from('profiles')
    .select('current_streak, longest_streak, last_active_date')
    .eq('id', id)
    .single();

  if (error) throw error;

  return {
    current: data.current_streak ?? 0,
    longest: data.longest_streak ?? 0,
    lastActiveDate: data.last_active_date,
  };
}
