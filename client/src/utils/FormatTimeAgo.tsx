/**
 * Convertit une date ISO en format "temps écoulé" lisible (ex: "2 hours ago")
 * @param isoDateString - Date ISO à comparer avec maintenant
 * @returns Chaîne formatée représentant le temps écoulé
 * @example
 * formatTimeAgo('2025-09-30T11:46:02.000Z') // '2 hours ago'
 * formatTimeAgo('2025-09-25T13:46:02.000Z') // '5 days ago'
 */

export const formatTimeAgo = (isoDateString: string): string => {
  const date = new Date(isoDateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return `${seconds} seconds ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minutes ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} months ago`;
  const years = Math.floor(months / 12);
  return `${years} years ago`;
};
