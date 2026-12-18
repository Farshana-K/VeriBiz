import { PAGE_ROUTES } from "../../constants/pageRoutes";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  fetchApplicationDetail,
  decideApplication,
  loadDocument,
  retryAIReview,
} from "../../redux/slices/applicationSlice";
import { useAppDispatch } from "../../redux/hooks";
import type { ApplicationDetail } from "../../types/application";
import { Feedback } from "../../components/common/Feedback";
import { StatusBadge } from "../../components/common/StatusBadge";
import { errorMessage } from "../../lib/api";
import {
  Eye,
  Download,
  FileText,
  X,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";

export default function ApplicationDetailPage() {
  const dispatch = useAppDispatch();
  const { id = "" } = useParams();
  const [item, setItem] = useState<ApplicationDetail | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reason, setReason] = useState("");
  const [documentUrl, setDocumentUrl] = useState("");

  useEffect(() => {
    let active = true;
    dispatch(fetchApplicationDetail(id))
      .unwrap()
      .then((a) => {
        if (active) setItem(a);
      })
      .catch((e) => {
        if (active) setError(errorMessage(e));
      });
    return () => {
      active = false;
    };
  }, [id, dispatch]);

  useEffect(
    () => () => {
      if (documentUrl) URL.revokeObjectURL(documentUrl);
    },
    [documentUrl],
  );

  async function decide(decision: "APPROVED" | "REJECTED") {
    if (decision === "REJECTED" && !reason.trim()) {
      setError("Enter a rejection reason.");
      return;
    }
    if (!window.confirm(`Confirm ${decision.toLowerCase()} decision?`)) return;
    setBusy(true);
    setError("");
    try {
      setItem(
        await dispatch(decideApplication({ id, decision, reason })).unwrap(),
      );
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function openDocument() {
    try {
      setDocumentUrl(await dispatch(loadDocument(id)).unwrap());
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  return (
    <section className="space-y-6">
      <Link
        className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
        to={PAGE_ROUTES.REVIEWER}
      >
        ← Back to applications
      </Link>

      <Feedback message={error} error />

      {!item ? (
        <p className="text-slate-500">
          {error ? "Unable to load application." : "Loading…"}
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-4xl font-bold text-slate-900">
              {item.businessName}
            </h1>
            <StatusBadge status={item.status} />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="panel space-y-5">
              <h2 className="section-title">Business details</h2>
              <dl className="divide-y divide-slate-100 text-sm">
                {[
                  ["Registration", item.registrationNumber],
                  ["Expiry", item.registrationExpiryDate],
                  ["Owner", item.ownerName],
                  ["Email", item.contactEmail],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 py-2.5"
                  >
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="text-right font-semibold text-slate-900">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="space-y-3 border-t border-slate-100 pt-5">
                <button
                  className="secondary inline-flex items-center gap-2"
                  onClick={() => void openDocument()}
                >
                  <FileText size={18} />
                  Load registration document
                </button>

                {documentUrl && (
                  <div className="flex flex-wrap items-center gap-3">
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
                      download={item.documentName || "registration-document"}
                    >
                      <Download size={18} />
                      Download document
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="panel space-y-4">
              <h2 className="section-title">AI review</h2>
              {item.aiReview ? (
                <>
                  <p
                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                      item.aiReview.mode === "MOCK"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-teal-100 text-teal-800"
                    }`}
                  >
                    {item.aiReview.mode === "MOCK"
                      ? "Mock result, not verified"
                      : "Real AI review"}
                  </p>
                  <p className="leading-relaxed text-slate-700">
                    {item.aiReview.summary}
                  </p>
                  <div className="space-y-3">
                    {item.aiReview.findings.map((f, i) => (
                      <div
                        key={i}
                        className="rounded-xl border-l-4 border-teal-600 bg-slate-50 p-3.5"
                      >
                        <strong className="text-slate-900">
                          {f.field}: {f.result}
                        </strong>
                        <p className="mt-1 text-sm text-slate-600">
                          {f.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="rounded-xl bg-slate-50 p-4 text-slate-600">
                  No AI result available. Check the document manually.
                </p>
              )}
              {item.status === "SUBMITTED" && (
                <button
                  className="secondary"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await dispatch(retryAIReview(id)).unwrap();
                      setItem(
                        await dispatch(fetchApplicationDetail(id)).unwrap(),
                      );
                    } catch (e) {
                      setError(errorMessage(e));
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Retry AI review
                </button>
              )}
            </div>
          </div>

          {["SUBMITTED", "AI_REVIEWED"].includes(item.status) && (
            <div className="panel space-y-4 border-teal-200 bg-teal-50/40">
              <h2 className="section-title">Final human decision</h2>
              <label className="block text-sm font-medium text-slate-700">
                Decision notes
                <textarea
                  className="field min-h-28"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-3">
                <button
                  className="primary"
                  disabled={busy}
                  onClick={() => void decide("APPROVED")}
                >
                  Approve
                </button>
                <button
                  className="danger"
                  disabled={busy}
                  onClick={() => void decide("REJECTED")}
                >
                  Reject
                </button>
              </div>
            </div>
          )}

          {item.decisionReason && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Decision notes</p>
              <p className="mt-1 font-medium text-slate-900">
                {item.decisionReason}
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
