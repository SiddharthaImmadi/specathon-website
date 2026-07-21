import { useEffect, useState } from "react";

const TARGET = new Date("2026-09-11T09:00:00+05:30").getTime();

export function useCountdown() {
  const [t, setT] = useState(() => Math.max(0, TARGET - Date.now()));

  useEffect(() => {
    const id = setInterval(() => setT(Math.max(0, TARGET - Date.now())), 1000);
    return () => clearInterval(id);
  }, []);

  const days = Math.floor(t / 86_400_000);
  const hours = Math.floor((t % 86_400_000) / 3_600_000);
  const minutes = Math.floor((t % 3_600_000) / 60_000);
  const seconds = Math.floor((t % 60_000) / 1000);

  return { days, hours, minutes, seconds, done: t <= 0 };
}
