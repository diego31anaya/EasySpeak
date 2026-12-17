import { skipToken, useQuery } from "@tanstack/react-query";
import { useAuth } from "@/providers/AuthProvider";
import { getStreak } from "../api/streaksProvider";

export function useStreak() {
  const { session } = useAuth();
  const userId = session?.user.id;

  const query = useQuery({
    queryKey: ["streak", userId],
    queryFn: userId ? () => getStreak(userId) : skipToken,
  });

  return query;
}
