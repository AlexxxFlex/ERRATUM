export const STATE_LABELS: Record<string, string> = {
  waiting: "En attente",
  running: "En cours",
  finished: "Terminée",
};

export const STAT_LABELS: Record<string, string> = {
  ships_destroyed: "Vaisseaux détruits",
  ships_lost: "Vaisseaux perdus",
  ore_collected: "Minerai collecté",
  ore_spent: "Minerai dépensé",
  ships_purchased: "Vaisseaux achetés",
  damage_dealt: "Dégâts infligés",
  damage_taken: "Dégâts subis",
};

export function formatShortDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function formatLongDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
