export const anatomyParts = [
  { title: "Housse respirante", text: "Un textile micro-aéré, déhoussable et lavable.", detail: "TEXTILE · CONFORT" },
  { title: "Mousse à mémoire de forme", text: "Une forme qui cale le bassin et répartit les points de pression.", detail: "SOUTIEN · MÉMOIRE DE FORME" },
  { title: "Poches d’air reliées en H", text: "Deux poches, à l’avant et à l’arrière, reliées par un conduit souple.", detail: "AIR · TRANSFERT DE POIDS" },
  { title: "Conduit et valve à sifflet atténué", text: "L’air rejoint la valve : un souffle feutré vous invite à vous redresser.", detail: "SIGNAL · SANS ÉLECTRONIQUE" },
] as const;

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

export function anatomyState(progress: number) {
  const p = clamp(progress);
  const separation = smooth(p / 0.6) * (1 - smooth((p - 0.82) / 0.18));
  const active = p >= 0.9 ? -1 : Math.min(3, Math.floor(p / 0.225));
  return { separation, active, rotation: p * Math.PI * 1.25 };
}
