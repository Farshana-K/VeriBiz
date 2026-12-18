const styles: Record<string, { pill: string; dot: string }> = {
  DRAFT: { pill: 'bg-slate-100 text-slate-700', dot: 'bg-slate-400' },
  SUBMITTED: { pill: 'bg-blue-50 text-blue-800', dot: 'bg-blue-500' },
  AI_REVIEWED: { pill: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
  APPROVED: { pill: 'bg-emerald-50 text-emerald-800', dot: 'bg-emerald-500' },
  REJECTED: { pill: 'bg-red-50 text-red-800', dot: 'bg-red-500' },
};

export function StatusBadge({ status }: { status: string }) {
  const s = styles[status] ?? styles.DRAFT;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${s.pill}`}>
      <span className={`h-2 w-2 rounded-full ${s.dot}`} aria-hidden="true" />
      {status.replaceAll('_', ' ')}
    </span>
  );
}
