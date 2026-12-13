import { useState } from "react";
import { CalendarCheck, CheckCircle2, ChevronRight, Info, Mail, Printer, ShieldCheck, XCircle } from "lucide-react";

import SmartLink from "../../components/common/SmartLink";
import usePageTitle from "../../components/common/usePageTitle";
import { API_URL, useLegal } from "../../config/legal";
import { APP_LINKS } from "../../config/site";
import { LegalLink } from "./LegalDocument";

/**
 * "Cancel contracts here" (/cancel) — public, no login (German §312k BGB).
 * Same form as the app's /cancel (resume-builder-admin/src/pages/cancel/cancelContractPage.jsx),
 * same API: POST /cancellations → turns auto-renew off + emails a confirmation right away.
 * The final button must say "Cancel now" (§312k).
 */

const CONTRACTS = [{ id: "premium", label: "Premium plan (subscription)" }];

const inputClass =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
const labelClass = "mb-1.5 block text-[14px] font-semibold text-ink";

const todayIso = () => new Date().toISOString().slice(0, 10);

const Choice = ({ name, value, checked, onChange, title, text }) => (
  <label
    className={`flex cursor-pointer gap-3 rounded-xl border p-3.5 transition ${
      checked ? "border-brand bg-brand-soft/60 ring-1 ring-brand" : "border-line bg-white hover:border-ink/25"
    }`}
  >
    <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="mt-1 h-4 w-4 accent-[#1d63e0]" />
    <span>
      <span className="block text-[15px] font-semibold text-ink">{title}</span>
      <span className="block text-[13px] leading-5 text-ink-soft">{text}</span>
    </span>
  </label>
);

const Receipt = ({ data }) => {
  const rows = [
    ["Reference", data.reference],
    ["Received", data.receivedAtText],
    ["Name", data.name],
    ["Email", data.email],
    ["Contract", data.contractName],
    ["Type", data.cancelType],
    ["End requested", data.requestedEnd],
    ...(data.reason ? [["Reason", data.reason]] : []),
  ];

  return (
    <div className="space-y-6" role="status">
      <div className="flex items-start gap-3">
        <CheckCircle2 size={28} className="mt-0.5 shrink-0 text-emerald-600" />
        <div>
          <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] !text-ink">Your cancellation has been received</h2>
          <p className="mt-1.5 text-[15px] leading-7 text-ink-soft">
            We have sent a confirmation to <strong className="text-ink">{data.email}</strong>. It tells you exactly when your
            plan ends. If you don&apos;t see it within a few minutes, check your spam folder.
          </p>
        </div>
      </div>

      <dl className="divide-y divide-line rounded-xl border border-line bg-paper text-[14px]">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-3 px-4 py-2.5">
            <dt className="text-ink-soft">{label}</dt>
            <dd className="break-words font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-4 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:bg-paper"
        >
          <Printer size={16} /> Print or save as PDF
        </button>
        <SmartLink to={APP_LINKS.billing} className="text-[14px] text-ink-soft underline-offset-4 hover:text-brand hover:underline">
          Changed your mind? Go to Billing &amp; plan
        </SmartLink>
      </div>
    </div>
  );
};

const CancelPage = () => {
  const legal = useLegal();
  usePageTitle("Cancel contracts here");

  const [form, setForm] = useState({
    cancelType: "ordinary",
    reason: "",
    name: "",
    email: "",
    contract: "premium",
    requestedEnd: "asap",
    requestedDate: "",
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const onInput = (key) => (event) => set(key)(event.target.value);

  const genericError = `Your cancellation could not be sent. Please try again, or ${
    legal.contactEmail ? `email it to ${legal.contactEmail}` : "send it to us by email"
  } — an email is also a valid cancellation.`;

  const submit = async (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;

    setSending(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/cancellations`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body?.data) {
        setError(body?.message || genericError);
        return;
      }
      setResult(body.data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError(genericError); // network / API not reachable
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(14,26,43,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,26,43,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
      />

      <div className="container relative max-w-3xl pb-20 pt-10 lg:pt-12">
        <nav aria-label="Breadcrumb" className="print:hidden">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-soft">
            <li>
              <SmartLink to="/" className="hover:text-ink hover:underline">
                Home
              </SmartLink>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight size={14} aria-hidden="true" className="text-ink-soft/60" />
              <span>Legal</span>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight size={14} aria-hidden="true" className="text-ink-soft/60" />
              <span aria-current="page" className="font-semibold text-ink">
                Cancel contracts here
              </span>
            </li>
          </ol>
        </nav>

        <header className="mb-8 mt-10 print:mb-4">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold text-brand">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
              <XCircle size={16} />
            </span>
            Legal
          </p>
          <h1 className="mt-5 font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] !text-ink sm:text-[54px]">
            Cancel contracts here
          </h1>
          <p className="mt-5 text-[18px] leading-relaxed text-ink-soft">
            Cancel your {legal.productName} subscription in under a minute — no login needed. You&apos;ll get a confirmation by
            email straight away.
          </p>
        </header>

        <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_18px_40px_-28px_rgba(14,26,43,0.35)] sm:p-8">
          {result ? (
            <Receipt data={result} />
          ) : (
            <form onSubmit={submit} className="space-y-7" noValidate>
              <div className="flex gap-3 rounded-xl border-l-[3px] border-brand bg-brand-soft/60 p-4 text-[14px] leading-6 text-ink">
                <Info size={17} className="mt-0.5 shrink-0 text-brand" />
                <p>
                  Cancelling stops the automatic renewal.{" "}
                  <strong>You keep Premium until the end of the period you already paid for</strong> and you won&apos;t be
                  charged again. Your resumes stay saved on the Free plan.
                </p>
              </div>

              <fieldset>
                <legend className={labelClass}>Type of cancellation</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <Choice
                    name="cancelType"
                    value="ordinary"
                    checked={form.cancelType === "ordinary"}
                    onChange={set("cancelType")}
                    title="Ordinary cancellation"
                    text="End my plan at the end of the paid period."
                  />
                  <Choice
                    name="cancelType"
                    value="extraordinary"
                    checked={form.cancelType === "extraordinary"}
                    onChange={set("cancelType")}
                    title="Extraordinary cancellation"
                    text="End it immediately for an important reason."
                  />
                </div>
                {form.cancelType === "extraordinary" && (
                  <div className="mt-3">
                    <label htmlFor="reason" className={labelClass}>
                      Reason for the immediate cancellation
                    </label>
                    <textarea id="reason" rows={3} required maxLength={2000} value={form.reason} onChange={onInput("reason")} className={inputClass} />
                  </div>
                )}
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Your name
                  </label>
                  <input id="name" required autoComplete="name" maxLength={200} value={form.name} onChange={onInput("name")} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email address of your account
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={320}
                    value={form.email}
                    onChange={onInput("email")}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contract" className={labelClass}>
                  Contract
                </label>
                <select id="contract" value={form.contract} onChange={onInput("contract")} className={inputClass}>
                  {CONTRACTS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className={labelClass}>When should the contract end?</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <Choice
                    name="requestedEnd"
                    value="asap"
                    checked={form.requestedEnd === "asap"}
                    onChange={set("requestedEnd")}
                    title="At the next possible date"
                    text="Usually the end of your current paid period."
                  />
                  <Choice
                    name="requestedEnd"
                    value="date"
                    checked={form.requestedEnd === "date"}
                    onChange={set("requestedEnd")}
                    title="On a specific date"
                    text="Choose the date below."
                  />
                </div>
                {form.requestedEnd === "date" && (
                  <div className="mt-3 max-w-xs">
                    <label htmlFor="requestedDate" className={labelClass}>
                      End date
                    </label>
                    <input
                      id="requestedDate"
                      type="date"
                      required
                      min={todayIso()}
                      value={form.requestedDate}
                      onChange={onInput("requestedDate")}
                      className={inputClass}
                    />
                  </div>
                )}
              </fieldset>

              {error && (
                <p className="rounded-xl bg-rose-50 p-3.5 text-[14px] font-medium text-rose-700" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-[13px] text-ink-soft">
                  <ShieldCheck size={16} className="text-brand" />
                  Sending this form is a binding cancellation.
                </p>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center rounded-lg bg-rose-600 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-rose-700 disabled:cursor-wait disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Cancel now"}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="mt-6 grid gap-4 text-[14px] leading-6 text-ink-soft sm:grid-cols-2 print:hidden">
          <p className="flex gap-2.5">
            <Mail size={16} className="mt-1 shrink-0 text-ink-soft/70" />
            <span>
              You can also cancel by email
              {legal.contactEmail ? (
                <>
                  {" "}
                  to <LegalLink to={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</LegalLink>
                </>
              ) : null}
              .
            </span>
          </p>
          <p className="flex gap-2.5">
            <CalendarCheck size={16} className="mt-1 shrink-0 text-ink-soft/70" />
            <span>
              Bought in the last 14 days? You may also{" "}
              <LegalLink to="/withdrawal">withdraw and get your money back</LegalLink>.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CancelPage;
