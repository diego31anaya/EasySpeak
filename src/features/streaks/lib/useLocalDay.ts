import { createContext, useContext, useEffect, useState } from "react";
import { AppState } from "react-native";

export const LocalDayContext = createContext<string | null>(null);

export function useSharedLocalDay() {
  const day = useContext(LocalDayContext);
  if (day === null) throw new Error("LocalDayContext is missing");
  return day;
}

export function deviceLocalDate(d: Date = new Date()): string {
  const iso = d.toLocaleDateString("en-CA"); // 'YYYY-MM-DD' in the device tz
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function useLocalDay() {
  const [localDay, setLocalDay] = useState(deviceLocalDate);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setLocalDay(deviceLocalDate(now));

      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timer = setTimeout(refresh, midnight.getTime() - now.getTime());
    }

    refresh();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refresh();
      else clearTimeout(timer);
    });

    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, []);

  return localDay;
}
