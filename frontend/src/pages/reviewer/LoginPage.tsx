import { PAGE_ROUTES } from '../../constants/pageRoutes';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { login } from '../../redux/slices/authSlice';
import { loginSchema } from '../../schemas/authSchema';
import { errorMessage } from '../../lib/api';
import { Feedback } from '../../components/common/Feedback';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector((s) => s.auth.loading);

  async function submit() {
    setError('');
    const r = loginSchema.safeParse({ email, password });
    if (!r.success) {
      setError(r.error.issues[0].message);
      return;
    }
    try {
      await dispatch(login(r.data)).unwrap();
      navigate(PAGE_ROUTES.REVIEWER, { replace: true });
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  return (
    <section className="mx-auto max-w-md pt-6">
      <div className="panel space-y-6">
        <div className="space-y-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal-700 text-white">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Reviewer sign in</h1>
          <p className="text-slate-600">Sign in to review submitted business applications.</p>
        </div>

        <Feedback message={error} error />

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              className="field"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input
              className="field"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button className="primary w-full py-3" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </section>
  );
}