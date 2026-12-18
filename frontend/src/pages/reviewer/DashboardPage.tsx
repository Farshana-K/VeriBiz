import { PAGE_ROUTES } from '../../constants/pageRoutes';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchApplications } from '../../redux/slices/applicationSlice';
import { logout } from '../../redux/slices/authSlice';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Feedback } from '../../components/common/Feedback';
import { errorMessage } from '../../lib/api';

const PAGE_SIZE = 10;
const statuses = ['', 'SUBMITTED', 'AI_REVIEWED', 'APPROVED', 'REJECTED'];

export default function DashboardPage() {
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [logoutError, setLogoutError] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, loading, error, pagination } = useAppSelector((s) => s.applications);

  useEffect(() => {
    void dispatch(fetchApplications({ status, page, limit: PAGE_SIZE }));
  }, [dispatch, status, page]);

  useEffect(() => {
    if (!loading && !error && pagination.currentPage === page && page > Math.max(1, pagination.totalPages)) {
      setPage(Math.max(1, pagination.totalPages));
    }
  }, [loading, error, pagination, page]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Reviewer dashboard</h1>
          <p className="mt-1 text-slate-600">Open an application to check the AI review and decide.</p>
        </div>
        <button
          className="secondary"
          onClick={async () => {
            try {
              await dispatch(logout()).unwrap();
              navigate(PAGE_ROUTES.LOGIN);
            } catch (e) {
              setLogoutError(errorMessage(e));
            }
          }}
        >
          Sign out
        </button>
      </div>

      <Feedback message={logoutError || error} error />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {statuses.map((s) => (
          <button
            key={s}
            aria-pressed={status === s}
            onClick={() => { setStatus(s); setPage(1); }}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
              status === s
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
            }`}
          >
            {s.replaceAll('_', ' ') || 'All statuses'}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <p className="p-8 text-slate-500">Loading…</p>
        ) : !items.length ? (
          <div className="p-10 text-center">
            <p className="text-lg font-semibold text-slate-800">No applications found.</p>
            <p className="mt-1 text-slate-500">Try another status filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Business</th>
                  <th className="px-5 py-3 font-semibold">Registration</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((a) => (
                  <tr key={a.id} className="transition hover:bg-teal-50/40">
                    <td className="px-5 py-4 font-semibold text-slate-900">{a.businessName}</td>
                    <td className="px-5 py-4 text-slate-600">{a.registrationNumber}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        className="font-semibold text-teal-700 hover:text-teal-900 hover:underline"
                        to={PAGE_ROUTES.applicationDetail(a.id)}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {!loading && !error && pagination.totalCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3" aria-label="Application pagination">
          <p className="text-sm text-slate-600">Showing {(pagination.currentPage - 1) * pagination.limit + 1}–{Math.min(pagination.currentPage * pagination.limit, pagination.totalCount)} of {pagination.totalCount} applications</p>
          <div className="flex items-center gap-3">
            <button type="button" className="secondary disabled:opacity-50" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</button>
            <span className="text-sm font-semibold text-slate-700">Page {pagination.currentPage} of {pagination.totalPages}</span>
            <button type="button" className="secondary disabled:opacity-50" disabled={page >= pagination.totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        </div>
      )}
    </section>
  );
}