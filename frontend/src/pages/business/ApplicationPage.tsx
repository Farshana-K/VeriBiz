
import { PAGE_ROUTES } from '../../constants/pageRoutes';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Eye, FileText, Download } from 'lucide-react';
import type { BusinessInput } from '../../types/application';
import { businessSchema, draftSchema, documentSchema } from '../../schemas/applicationSchema';
import { saveDraft, submitApplication, resumeDraft } from '../../redux/slices/applicationSlice';
import { useAppDispatch } from '../../redux/hooks';
import { errorMessage } from '../../lib/api';
import { Feedback } from '../../components/common/Feedback';

const empty: BusinessInput = {
  businessName: '',
  registrationNumber: '',
  registrationExpiryDate: '',
  ownerName: '',
  contactEmail: '',
};

const fields: { key: keyof BusinessInput; label: string; type: string }[] = [
  { key: 'businessName', label: 'Business name', type: 'text' },
  { key: 'registrationNumber', label: 'Registration number', type: 'text' },
  { key: 'registrationExpiryDate', label: 'Registration expiry date', type: 'date' },
  { key: 'ownerName', label: 'Owner name', type: 'text' },
  { key: 'contactEmail', label: 'Contact email', type: 'email' },
];

const stepLabels = ['Your details', 'Review'];

function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-3 text-sm font-semibold" aria-label="Progress">
      {stepLabels.map((label, i) => (
        <li key={label} className="flex items-center gap-3" aria-current={i === current ? 'step' : undefined}>
          <span className={`grid h-7 w-7 place-items-center rounded-full text-xs ${i <= current ? 'bg-teal-700 text-white' : 'bg-slate-200 text-slate-500'}`}>
            {i < current ? '✓' : i + 1}
          </span>

          <span className={i <= current ? 'text-slate-900' : 'text-slate-400'}>
            {label}
          </span>

          {i < stepLabels.length - 1 && (
            <span className="h-px w-10 bg-slate-300" />
          )}
        </li>
      ))}
    </ol>
  );
}

export default function ApplicationPage() {
  const dispatch = useAppDispatch();
  const { token } = useParams();

  const [input, setInput] = useState(empty);
  const [file, setFile] = useState<File | null>(null);
  const [existing, setExisting] = useState('');
  const [activeToken, setActiveToken] = useState(token);
  const [step, setStep] = useState<'edit' | 'review' | 'done'>('edit');
  const [busy, setBusy] = useState(Boolean(token));
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [resumeFailed, setResumeFailed] = useState(false);
  const [documentUrl, setDocumentUrl] = useState('');

  // Resume previously saved draft
  useEffect(() => {
    if (!token) return;

    let active = true;

    dispatch(resumeDraft(token))
      .unwrap()
      .then((r) => {
        if (active) {
          const a = r.application;

          setInput({
            businessName: a.businessName,
            registrationNumber: a.registrationNumber,
            registrationExpiryDate: a.registrationExpiryDate.slice(0, 10),
            ownerName: a.ownerName,
            contactEmail: a.contactEmail,
          });

          setExisting(a.documentName || '');
        }
      })
      .catch((e) => {
        if (active) {
          setError(errorMessage(e));
          setResumeFailed(true);
        }
      })
      .finally(() => {
        if (active) setBusy(false);
      });

    return () => {
      active = false;
    };
  }, [token, dispatch]);

  // Generate a local document preview URL
  useEffect(() => {
    if (!file) {
      setDocumentUrl('');
      return;
    }

    const url = URL.createObjectURL(file);

    setDocumentUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  // Validate application details and document
  function validate(full: boolean) {
    const result = full
      ? businessSchema.safeParse(input)
      : draftSchema.safeParse(input);

    if (!result.success) {
      setError(
        result.error.issues
          .map((i) => `${i.path.join('.')}: ${i.message}`)
          .join('; ')
      );

      return false;
    }

    if (file) {
      const f = documentSchema.safeParse(file);

      if (!f.success) {
        setError(f.error.issues[0].message);
        return false;
      }
    }

    if (full && !file && !existing) {
      setError('Upload a registration document.');
      return false;
    }

    setError('');
    return true;
  }

  // Save application as draft
  async function save() {
    if (!validate(false)) return;

    setBusy(true);
    setMessage('');

    try {
      const r = await dispatch(
        saveDraft({
          input,
          file,
          token: activeToken,
        })
      ).unwrap();

      if (r.resumeToken) {
        setActiveToken(r.resumeToken);
      }

      if (file) {
        setExisting(file.name);
      }

      setMessage('Draft saved. Check your email for the resume link.');
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  // Submit application for review
  async function submit() {
    if (!validate(true)) return;

    setBusy(true);

    try {
      await dispatch(
        submitApplication({
          input,
          file,
          token: activeToken,
        })
      ).unwrap();

      setStep('done');
      setFile(null);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  // Successful submission page
  if (step === 'done') {
    return (
      <div className="panel mx-auto max-w-xl space-y-4 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-100 text-3xl text-teal-700">
          ✓
        </div>

        <h1 className="text-3xl font-bold">
          Application submitted
        </h1>

        <p className="text-slate-600">
          Your application is awaiting review. The final decision will be sent
          to your contact email.
        </p>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-slate-900">
          {step === 'review'
            ? 'Review your application'
            : 'Business application'}
        </h1>

        {!resumeFailed && (
          <Stepper current={step === 'review' ? 1 : 0} />
        )}
      </div>

      <Feedback message={error} error />
      <Feedback message={message} />

      {resumeFailed ? (
        <div className="panel space-y-3">
          <p className="text-slate-600">
            We could not open that draft link.
          </p>

          <a className="primary" href={PAGE_ROUTES.RECOVER}>
            Request a new resume link
          </a>
        </div>
      ) : (
        <div className="panel space-y-8">
          {step === 'edit' ? (
            <>
              {/* Business details */}
              <div>
                <h2 className="section-title">
                  Business details
                </h2>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => (
                    <label key={f.key} className="block text-sm font-medium text-slate-700">
                      <span>{f.label}</span>

                      <input
                        className="field"
                        type={f.type}
                        value={input[f.key]}
                        onChange={(e) =>
                          setInput((v) => ({
                            ...v,
                            [f.key]: e.target.value,
                          }))
                        }
                        disabled={busy}
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Registration document upload */}
              <div>
                <h2 className="section-title">
                  Registration document
                </h2>

                <label className="mt-4 block rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-5 text-sm transition hover:border-teal-500">
                  <input
                    className="block w-full text-sm text-slate-600 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-teal-700 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-teal-800"
                    type="file"
                    accept="application/pdf,image/jpeg,image/png"
                    onChange={(e) =>
                      setFile(e.target.files?.[0] || null)
                    }
                    disabled={busy}
                  />

                  <span className="mt-3 block text-slate-500">
                    PDF, JPG or PNG, up to 10 MB
                  </span>

                  {existing && (
                    <span className="mt-1 block font-medium text-teal-800">
                      Saved document: {existing}
                    </span>
                  )}

                  {file && (
                    <span className="mt-1 block font-medium text-teal-800">
                      Selected document: {file.name}
                    </span>
                  )}
                </label>
              </div>

              {/* Edit step actions */}
              <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                <button
                  className="secondary"
                  disabled={busy}
                  onClick={() => void save()}
                >
                  Save draft & continue later
                </button>

                <button
                  className="primary"
                  disabled={busy}
                  onClick={() => {
                    if (validate(true)) {
                      setStep('review');
                    }
                  }}
                >
                  Review & submit
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Review business details */}
              <dl className="divide-y divide-slate-100">
                {fields.map((f) => (
                  <div key={f.key} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="text-sm text-slate-500">
                      {f.label}
                    </dt>

                    <dd className="font-semibold text-slate-900 sm:text-right">
                      {input[f.key]}
                    </dd>
                  </div>
                ))}

                {/* Review registration document */}
                <div className="space-y-3 py-4">
                  <dt className="text-sm text-slate-500">
                    Registration document
                  </dt>

                  <dd className="space-y-3">
                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <FileText
                        size={28}
                        className="shrink-0 text-teal-700"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="break-all font-semibold text-slate-900">
                          {file?.name || existing}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {file
                            ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                            : 'Previously saved document'}
                        </p>
                      </div>
                    </div>

                    {/* Document preview and download */}
                    {documentUrl && (
                      <div className="flex flex-wrap gap-3">
                        <a
                          className="secondary inline-flex items-center gap-2"
                          href={documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Eye size={18} />
                          View document
                        </a>

                        <a
                          className="secondary inline-flex items-center gap-2"
                          href={documentUrl}
                          download={file?.name || existing}
                        >
                          <Download size={18} />
                          Download document
                        </a>
                      </div>
                    )}

                    {!file && existing && (
                      <p className="text-sm text-slate-500">
                        Your previously saved document will be submitted.
                        To preview a local copy or replace it, return to
                        Edit details.
                      </p>
                    )}
                  </dd>
                </div>
              </dl>

              {/* Review step actions */}
              <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                <button
                  className="secondary"
                  disabled={busy}
                  onClick={() => setStep('edit')}
                >
                  Edit details
                </button>

                <button
                  className="primary"
                  disabled={busy}
                  onClick={() => void submit()}
                >
                  {busy ? 'Submitting…' : 'Confirm submission'}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
