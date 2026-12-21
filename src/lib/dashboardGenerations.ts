export const DASHBOARD_TOOLS = [
  { key: 'full', label: 'Full reports', path: '/generate' },
  { key: 'mock-interview', label: 'Mock interview', path: '/mock-interview' },
  { key: 'live-hr-interview', label: 'Live HR interview', path: '/live-hr-interview' },
  ...[
    ['resume-builder', 'Resume builder'], ['cover-letter', 'Cover letter'],
    ['resume-analyzer', 'Resume analyzer'], ['career-advisor', 'Career advisor'],
    ['hr-interview', 'HR interview'], ['flash-cards', 'Flash cards'],
    ['sop-generator', 'SOP generator'], ['essay', 'Essay writer'], ['ppt-outline', 'Presentation outline'],
  ].map(([slug, label]) => ({ key: `student:${slug}`, label, path: `/student-tool/${slug}` })),
];

export function generationsLeft(isPro: boolean, credits: number | undefined, used: number): number {
  return isPro ? Math.max(0, credits ?? 3) : Math.max(0, 1 - used);
}

export function quickGenerationsLeft(isPro: boolean, legacyCredits: number, used: number): number {
  return Math.max(0, legacyCredits) + (isPro ? 0 : Math.max(0, 1 - used));
}

export function referralProgress(total: number, paid: number) {
  const conversion = total > 0 ? paid / total * 100 : 0;
  return { points: paid, conversion, eligible: paid >= 30 && conversion >= 80 };
}
