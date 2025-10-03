/**
 * Extrait la date au format YYYY-MM-DD depuis un timestamp ISO
 * @param isoString - Date ISO (ex: '2025-09-30T13:46:02.000Z')
 * @returns Date au format 2024-12-15
 */
export function extractDate(isoString: string): string {
  return isoString.split("T")[0];
}

/**
 * Extrait l'heure au format HH:MM depuis un timestamp ISO
 * @param isoString - Date ISO (ex: '2025-09-30T13:46:02.000Z')
 * @returns Heure au format 14:00
 */
export function extractTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toTimeString().slice(0, 5);
}
