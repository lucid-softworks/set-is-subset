/** Returns whether subset is contained by superset. */
export function isSubset<T>(
  subset: ReadonlySet<T>,
  superset: ReadonlySet<T>,
): boolean {
  if (subset.size > superset.size) return false;
  for (const value of subset) {
    if (!superset.has(value)) return false;
  }
  return true;
}
