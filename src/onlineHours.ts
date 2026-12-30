// Quando o botão do hero pode dizer "Estou online agora": dias úteis, no horário de Brasília.
import { DADOS } from './data/dados';

const START_HOUR = DADOS.abre;
const END_HOUR = DADOS.fecha;

// Feriados nacionais de data fixa (mês-dia). A Sexta-feira Santa é calculada.
const FIXED_HOLIDAYS = new Set([
  '1-1', '4-21', '5-1', '9-7', '10-12', '11-2', '11-15', '11-20', '12-25',
]);

function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

export function isOnlineHours(now: Date = new Date()): boolean {
  try {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        hourCycle: 'h23',
      })
        .formatToParts(now)
        .map((part) => [part.type, Number(part.value)]),
    );
    const { year, month, day, hour } = parts;
    if (hour < START_HOUR || hour >= END_HOUR) return false;

    const date = new Date(Date.UTC(year, month - 1, day));
    const weekday = date.getUTCDay();
    if (weekday === 0 || weekday === 6) return false;
    if (FIXED_HOLIDAYS.has(`${month}-${day}`)) return false;

    const goodFriday = easterSunday(year);
    goodFriday.setUTCDate(goodFriday.getUTCDate() - 2);
    return date.getTime() !== goodFriday.getTime();
  } catch {
    // Sem como saber a hora de Brasília, melhor não prometer presença.
    return false;
  }
}
