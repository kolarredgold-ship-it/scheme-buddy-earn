/** Only employment listings belong in public job discovery. */
export const JOB_CATEGORIES = ["govt_jobs", "private_jobs"] as const;
export function isJobCategory(category: string): boolean {
  return JOB_CATEGORIES.some((jobCategory) => jobCategory === category);
}
export function filterJobListings<T extends { category: string; title: string; description?: string | null }>(listings: T[], query = ""): T[] {
  const term = query.trim().toLowerCase();
  return listings.filter((listing) => isJobCategory(listing.category) &&
    (!term || `${listing.title} ${listing.description ?? ""}`.toLowerCase().includes(term)));
}
