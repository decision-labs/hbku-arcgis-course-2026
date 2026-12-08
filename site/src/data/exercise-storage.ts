/** localStorage keys for per-day exercise checklists (browser-only session). */
export function exerciseStorageKey(day: 1 | 2 | 3 | 4): string {
  return `hbku-arcgis-course-2026:day-${day}-exercise`;
}