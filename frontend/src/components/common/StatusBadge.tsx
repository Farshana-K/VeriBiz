import type { ApplicationStatus } from '../../types/application';
export function StatusBadge({status}: {status: ApplicationStatus}) { return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status==='APPROVED'?'bg-green-100 text-green-800':status==='REJECTED'?'bg-red-100 text-red-800':'bg-slate-100 text-slate-700'}`}>{status.replaceAll('_',' ')}</span>; }
