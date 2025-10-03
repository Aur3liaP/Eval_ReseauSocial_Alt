/**
 * Fonction fetcher générique pour SWR
 * Effectue une requête fetch et parse automatiquement la réponse JSON
 * 
 * @param args - Arguments du fetch (URL et options)
 * @returns Promise avec les données JSON parsées
 * @throws Error si la requête échoue
 * 
 * @example
 * // Utilisation avec SWR
 * const { data } = useSWR('/api/users', fetcher);
 * 
 * @example
 * // Utilisation directe
 * const data = await fetcher('https://api.example.com/data');
 */

const fetcher = (...args: [RequestInfo, RequestInit?]) =>
  fetch(...args).then((res) => res.json());

export default fetcher;
