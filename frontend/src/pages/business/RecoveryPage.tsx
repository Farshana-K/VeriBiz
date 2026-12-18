import { useState } from 'react';
import { requestRecovery, verifyOtp } from '../../redux/slices/draftSlice';
import { useAppDispatch } from '../../redux/hooks';
import { recoverySchema, otpSchema } from '../../schemas/draftSchema';
import { errorMessage } from '../../lib/api';
import { Feedback } from '../../components/common/Feedback';

export default function RecoveryPage() {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [stage, setStage] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function send() {
    setError('');
    const r = stage === 0 ? recoverySchema.safeParse({ email }) : otpSchema.safeParse({ email, otp });
    if (!r.success) {
      setError(r.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      if (stage === 0) {
        await dispatch(requestRecovery(email)).unwrap();
        setStage(1);
      } else {
        await dispatch(verifyOtp({ email, otp })).unwrap();
        setStage(2);
      }
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel mx-auto max-w-md space-y-5">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Resume your draft</h1>
        {stage < 2 && (
          <p className="text-slate-600">
            {stage === 0
              ? 'Enter the email you used. We will send a 6-digit verification code.'
              : `Enter the code we sent to ${email}.`}
          </p>
        )}
      </div>

      <Feedback message={error} error />

      {stage === 2 ? (
        <div className="flex items-start gap-3 rounded-xl bg-teal-50 p-4 text-teal-900">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-700 text-sm text-white">
            ✓
          </span>
          <p>If a draft is available, a new resume link will be sent to your email.</p>
        </div>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              className="field"
              type="email"
              value={email}
              disabled={stage === 1 || busy}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {stage === 1 && (
            <label className="block text-sm font-medium text-slate-700">
              Verification code
              <input
                className="field text-center text-xl font-semibold tracking-[0.35em]"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </label>
          )}
          <button className="primary w-full py-3" disabled={busy}>
            {stage === 0 ? 'Request verification code' : 'Verify & request link'}
          </button>
        </form>
      )}
    </section>
  );
}