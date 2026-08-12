export const OPENING_DATE_ISO = "2026-08-14T00:00:00+05:00";

export type CountdownState = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasOpened: boolean;
};

export function getCountdown(now: Date = new Date()): CountdownState {
  const target = new Date(OPENING_DATE_ISO).getTime();
  const diff = target - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasOpened: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, hasOpened: false };
}
