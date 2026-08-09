const TIME_ZONE = "America/Santiago";

export function formatMatchDateTime(value: string) {
  return new Intl.DateTimeFormat("es-CL", { weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TIME_ZONE }).format(new Date(value));
}

export function formatMatchDay(value: string) {
  return new Intl.DateTimeFormat("es-CL", { weekday: "short", day: "2-digit", month: "short", timeZone: TIME_ZONE }).format(new Date(value));
}

export function formatMatchTime(value: string) {
  return new Intl.DateTimeFormat("es-CL", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TIME_ZONE }).format(new Date(value));
}

export function formatLongMatchDateTime(value: string) {
  return new Intl.DateTimeFormat("es-CL", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TIME_ZONE }).format(new Date(value));
}
