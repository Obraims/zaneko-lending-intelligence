import { useCallback, useEffect, useMemo, useState } from 'react';
import { assessUnderwriting, UnderwritingInputError, } from '../domain/underwriting';
import { buildAnonymousDemoPreview } from '../domain/demoPreview';
import { summarizeApplications } from '../domain/workflowSummary';
async function requestApi(path, init) {
    const { apiRequest } = await import('../lib/api');
    return apiRequest(path, init);
}
const EMPTY_FORM = {
    productId: '',
    requestedAmount: '',
    memberSavings: '',
    monthlyIncome: '',
    existingDeductions: '',
    guarantorContribution: '',
    termMonths: '',
    memberMessage: '',
};
const ROLE_LABELS = {
    MEMBER: 'Member',
    CREDIT_OFFICER: 'Credit officer',
    LOAN_COMMITTEE: 'Loan committee',
    SACCO_ADMIN: 'SACCO administrator',
    DEMO_VIEWER: 'Read-only demo',
};
function formatKes(value) {
    if (value === null || value === undefined || !Number.isFinite(value))
        return 'Not available';
    return new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: 'KES',
        maximumFractionDigits: 0,
    }).format(value);
}
function statusLabel(status) {
    const labels = {
        SUBMITTED: 'Submitted',
        UNDER_REVIEW: 'Under review',
        ADDITIONAL_INFORMATION_REQUIRED: 'Information requested',
        RECOMMENDED: 'Recommended to committee',
        APPROVED: 'Approved by committee',
        REJECTED: 'Rejected by committee',
    };
    return labels[status];
}
function inputFromForm(form) {
    const rawValues = [
        form.requestedAmount,
        form.memberSavings,
        form.monthlyIncome,
        form.existingDeductions,
        form.guarantorContribution,
        form.termMonths,
    ];
    if (rawValues.some((value) => value.trim() === ''))
        return null;
    const [requestedAmount, memberSavings, monthlyIncome, existingDeductions, guarantorContribution, termMonths] = rawValues.map(Number);
    if (![requestedAmount, memberSavings, monthlyIncome, existingDeductions, guarantorContribution, termMonths].every(Number.isFinite) ||
        requestedAmount < 0 ||
        memberSavings < 0 ||
        monthlyIncome <= 0 ||
        existingDeductions < 0 ||
        guarantorContribution < 0 ||
        termMonths < 1 ||
        !Number.isInteger(termMonths)) {
        return null;
    }
    return { requestedAmount, memberSavings, monthlyIncome, existingDeductions, guarantorContribution, termMonths };
}
function CheckRow({ name, status }) {
    const label = status === 'PASS' ? 'Meets configured check' : status === 'FAIL' ? 'Does not meet configured check' : 'Information missing';
    const color = status === 'PASS' ? 'text-emerald-300' : status === 'FAIL' ? 'text-rose-300' : 'text-amber-200';
    return (<div className="flex items-center justify-between gap-3 border-b border-slate-800 py-2 text-sm last:border-b-0">
      <span className="text-slate-300">{name}</span>
      <span className={`text-right font-medium ${color}`}>{label}</span>
    </div>);
}
export default function WorkflowDesk({ demoPreview = false }) {
    const [session, setSession] = useState(null);
    const [products, setProducts] = useState([]);
    const [applications, setApplications] = useState([]);
    const [selectedId, setSelectedId] = useState('');
    const [history, setHistory] = useState([]);
    const [previewHistory, setPreviewHistory] = useState([]);
    const [historyVersion, setHistoryVersion] = useState(0);
    const [form, setForm] = useState(EMPTY_FORM);
    const [decisionNote, setDecisionNote] = useState('');
    const [memberReply, setMemberReply] = useState('');
    const [explanation, setExplanation] = useState('');
    const [error, setError] = useState('');
    const [historyError, setHistoryError] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const loadApplications = useCallback(async () => {
        const result = await requestApi('/applications');
        setApplications(result.applications);
        setSelectedId((currentId) => (currentId && result.applications.some(({ id }) => id === currentId)
            ? currentId
            : result.applications[0]?.id ?? ''));
    }, []);
    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                if (demoPreview) {
                    const preview = buildAnonymousDemoPreview();
                    if (!active)
                        return;
                    setSession(preview.session);
                    setProducts(preview.products);
                    setApplications(preview.applications);
                    setPreviewHistory(preview.history);
                    setSelectedId(preview.applications[0]?.id ?? '');
                    setForm((current) => ({
                        ...current,
                        productId: current.productId || preview.products[0]?.id || '',
                        termMonths: current.termMonths || String(preview.products[0]?.termOptions[0] ?? ''),
                    }));
                    return;
                }
                const [sessionResult, productsResponse] = await Promise.all([
                    requestApi('/session'),
                    fetch('/api/loan-products'),
                ]);
                if (!productsResponse.ok)
                    throw new Error('Loan product information could not be loaded.');
                const productsResult = await productsResponse.json();
                if (!active)
                    return;
                setSession(sessionResult);
                setProducts(productsResult.products);
                setForm((current) => ({
                    ...current,
                    productId: current.productId || productsResult.products[0]?.id || '',
                    termMonths: current.termMonths || String(productsResult.products[0]?.termOptions[0] ?? ''),
                }));
                await loadApplications();
            }
            catch (cause) {
                if (active)
                    setError(cause instanceof Error ? cause.message : 'The application workspace could not be loaded.');
            }
            finally {
                if (active)
                    setLoading(false);
            }
        };
        void load();
        return () => { active = false; };
    }, [demoPreview, loadApplications]);
    const selectedApplication = applications.find(({ id }) => id === selectedId) ?? null;
    const summary = useMemo(() => summarizeApplications(applications), [applications]);
    useEffect(() => {
        let active = true;
        setExplanation('');
        setHistoryError('');
        if (!selectedId) {
            setHistory([]);
            return () => { active = false; };
        }
        if (demoPreview) {
            setHistory(previewHistory.filter((entry) => entry.applicationId === selectedId));
            return () => { active = false; };
        }
        requestApi(`/applications/${encodeURIComponent(selectedId)}/history`)
            .then(({ history: records }) => {
            if (active)
                setHistory(records);
        })
            .catch((cause) => {
            if (active)
                setHistoryError(cause instanceof Error ? cause.message : 'Application history could not be loaded.');
        });
        return () => { active = false; };
    }, [demoPreview, previewHistory, selectedId, historyVersion]);
    const selectedProduct = products.find(({ id }) => id === form.productId);
    const previewInput = inputFromForm(form);
    const preview = useMemo(() => {
        if (!selectedProduct || !previewInput)
            return null;
        try {
            return {
                assessment: assessUnderwriting(previewInput, selectedProduct.policy, selectedProduct.annualRate),
                error: null,
            };
        }
        catch (cause) {
            if (cause instanceof UnderwritingInputError)
                return { assessment: null, error: cause.message };
            throw cause;
        }
    }, [previewInput, selectedProduct]);
    const updateForm = (key, value) => {
        setForm((current) => ({ ...current, [key]: value }));
    };
    const runAction = async (path, body) => {
        if (demoPreview) {
            setError('The anonymous demo preview is read-only.');
            return false;
        }
        setSubmitting(true);
        setError('');
        try {
            await requestApi(path, {
                method: 'POST',
                ...(body ? { body: JSON.stringify(body) } : {}),
            });
            setDecisionNote('');
            setMemberReply('');
            setExplanation('');
            await loadApplications();
            setHistoryVersion((version) => version + 1);
            return true;
        }
        catch (cause) {
            setError(cause instanceof Error ? cause.message : 'The requested action could not be completed.');
            return false;
        }
        finally {
            setSubmitting(false);
        }
    };
    const handleSubmitApplication = async (event) => {
        event.preventDefault();
        if (!previewInput || !form.productId || !preview?.assessment) {
            setError('Complete each financial field with a valid value before submitting.');
            return;
        }
        const submitted = await runAction('/applications', {
            productId: form.productId,
            ...previewInput,
            memberMessage: form.memberMessage.trim(),
        });
        if (submitted) {
            setForm((current) => ({ ...EMPTY_FORM, productId: current.productId, termMonths: current.termMonths }));
        }
    };
    const handleExplanation = async () => {
        if (!selectedApplication)
            return;
        if (demoPreview) {
            setError('Credit memo generation is not available in the anonymous demo preview.');
            return;
        }
        setSubmitting(true);
        setError('');
        try {
            const result = await requestApi(`/applications/${encodeURIComponent(selectedApplication.id)}/explanation`, { method: 'POST' });
            setExplanation(`${result.explanation} (Source: ${result.source === 'AI' ? 'Gemini explanation' : 'deterministic fallback'})`);
        }
        catch (cause) {
            setError(cause instanceof Error ? cause.message : 'The credit memo could not be generated.');
        }
        finally {
            setSubmitting(false);
        }
    };
    if (loading) {
        return <p className="py-12 text-center text-sm text-slate-300">Loading your SACCO applications...</p>;
    }
    if (!session) {
        return (<section className="mx-auto max-w-2xl rounded-xl border border-rose-500/30 bg-rose-950/20 p-5" role="alert">
        <h1 className="font-semibold text-white">Account access needs attention</h1>
        <p className="mt-2 text-sm leading-6 text-slate-300">{error}</p>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Ask the SACCO administrator to assign your role and SACCO access, then sign in again.
        </p>
      </section>);
    }
    const canAssess = session.role === 'CREDIT_OFFICER' || session.role === 'SACCO_ADMIN';
    const canRecommend = canAssess;
    const canDecide = session.role === 'LOAN_COMMITTEE' || session.role === 'SACCO_ADMIN';
    const canApply = session.role === 'MEMBER';
    return (<section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">SACCO loan review</p>
          <h1 className="mt-2 text-2xl font-bold text-white">
            {canApply ? 'My applications' : canDecide && !canAssess ? 'Committee queue' : 'Review queue'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Policy checks inform the review. An authorised person records every recommendation and committee decision.
          </p>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
          {ROLE_LABELS[session.role]}
        </span>
      </div>

      {!demoPreview && (<section aria-label="Live application overview" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
                {
                    label: 'Applications in your access scope',
                    value: String(summary.applicationCount),
                    detail: 'Records returned for your signed-in role',
                },
                {
                    label: 'Total requested amount',
                    value: summary.requestedAmountTotal === null ? 'Not available' : formatKes(summary.requestedAmountTotal),
                    detail: 'Requested amounts, not outstanding loan balances',
                },
                {
                    label: 'Pending committee review',
                    value: String(summary.pendingCommitteeCount),
                    detail: 'Applications recommended to committee',
                },
                {
                    label: 'Average assessed DSR',
                    value: summary.averageAssessedDsr === null ? 'Not available' : `${(summary.averageAssessedDsr * 100).toFixed(1)}%`,
                    detail: `${summary.assessedApplicationCount} visible assessed record${summary.assessedApplicationCount === 1 ? '' : 's'}`,
                },
            ].map(({ label, value, detail }) => (<article key={label} className="rounded-xl border border-slate-800 bg-[#08162a] p-4">
              <h2 className="text-xs font-medium text-slate-400">{label}</h2>
              <p className="mt-2 text-xl font-semibold text-white">{value}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
            </article>))}
          <p className="sr-only">
            Portfolio-at-risk is not shown because repayment and delinquency history is not available in this workflow.
          </p>
        </section>)}

      {demoPreview && (<p className="rounded-lg border border-sky-500/25 bg-sky-950/20 px-4 py-3 text-sm leading-6 text-sky-100">
          Anonymous read-only preview. Applications, members, calculations, and history shown here are synthetic; no Firebase account or protected API is used.
        </p>)}

      {error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-950/30 px-4 py-3 text-sm text-rose-200">{error}</p>}

      {canApply && (<details className="rounded-xl border border-slate-800 bg-[#08162a]">
          <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-white">
            Start a loan application
            <span className="ml-2 text-sm font-normal text-slate-400">Demo products use illustrative policy values.</span>
          </summary>
          <form onSubmit={handleSubmitApplication} className="grid gap-4 border-t border-slate-800 p-5 sm:grid-cols-2">
            <label className="text-sm text-slate-300 sm:col-span-2">
              Loan type
              <select value={form.productId} onChange={(event) => {
                const product = products.find(({ id }) => id === event.target.value);
                setForm((current) => ({
                    ...current,
                    productId: event.target.value,
                    termMonths: String(product?.termOptions[0] ?? ''),
                }));
            }} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white">
                {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
              </select>
            </label>
            {[
                ['requestedAmount', 'Requested amount (KES)'],
                ['memberSavings', 'Member savings (KES)'],
                ['monthlyIncome', 'Gross monthly income (KES)'],
                ['existingDeductions', 'Existing monthly deductions (KES)'],
                ['guarantorContribution', 'Guarantor contribution (KES)'],
            ].map(([key, label]) => (<label key={key} className="text-sm text-slate-300">
                {label}
                <input type="number" min="0" step="1" value={form[key]} onChange={(event) => updateForm(key, event.target.value)} required className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"/>
              </label>))}
            <label className="text-sm text-slate-300">
              Repayment term (months)
              <select value={form.termMonths} onChange={(event) => updateForm('termMonths', event.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white">
                {(selectedProduct?.termOptions ?? []).map((term) => <option key={term} value={term}>{term} months</option>)}
              </select>
            </label>
            <label className="text-sm text-slate-300 sm:col-span-2">
              Note for the credit officer (optional)
              <textarea value={form.memberMessage} maxLength={1000} onChange={(event) => updateForm('memberMessage', event.target.value)} rows={3} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"/>
            </label>
            {preview?.error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-950/30 p-3 text-sm text-rose-200 sm:col-span-2">{preview.error}</p>}
            {preview?.assessment && (<div className="rounded-lg border border-emerald-500/20 bg-emerald-950/10 p-4 text-sm sm:col-span-2">
                <p className="font-semibold text-emerald-200">Indicative policy pre-check — not an approval</p>
                <div className="mt-3 grid gap-2 text-slate-300 sm:grid-cols-3">
                  <p>Maximum from savings: {formatKes(preview.assessment.maximumLoanFromSavings)}</p>
                  <p>Estimated monthly instalment: {formatKes(preview.assessment.monthlyInstallment)}</p>
                  <p>Debt-service ratio: {preview.assessment.debtServiceRatio === null ? 'Not available' : `${(preview.assessment.debtServiceRatio * 100).toFixed(1)}%`}</p>
                </div>
                <p className="mt-2 text-slate-400">{preview.assessment.explanation}</p>
              </div>)}
            <button type="submit" disabled={submitting || !preview?.assessment} className="rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2">
              {submitting ? 'Submitting...' : 'Submit application'}
            </button>
          </form>
        </details>)}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <section className="overflow-hidden rounded-xl border border-slate-800 bg-[#08162a]">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <h2 className="font-semibold text-white">{canApply ? 'Your applications' : 'Applications'}</h2>
            <span className="text-xs text-slate-400">{applications.length} record{applications.length === 1 ? '' : 's'}</span>
          </div>
          {applications.length === 0 ? (<p className="px-4 py-8 text-sm text-slate-400">{canApply ? 'You have not submitted an application yet.' : 'There are no applications in this SACCO queue.'}</p>) : (<ul className="divide-y divide-slate-800">
              {applications.map((application) => (<li key={application.id}>
                  <button type="button" onClick={() => setSelectedId(application.id)} aria-current={application.id === selectedId ? 'true' : undefined} className={`w-full px-4 py-4 text-left ${application.id === selectedId ? 'bg-emerald-500/10' : 'hover:bg-slate-900/60'}`}>
                    <span className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-white">{products.find(({ id }) => id === application.productId)?.name ?? 'Loan application'}</span>
                      <span className="text-xs text-slate-400">{statusLabel(application.status)}</span>
                    </span>
                    <span className="mt-1 block text-sm text-slate-400">{formatKes(application.requestedAmount)}</span>
                    {!canApply && <span className="mt-1 block font-mono text-xs text-slate-500">{application.id.slice(0, 8)}</span>}
                  </button>
                </li>))}
            </ul>)}
        </section>

        <section className="min-w-0 rounded-xl border border-slate-800 bg-[#08162a] p-4 sm:p-5">
          {!selectedApplication ? (<p className="py-8 text-sm text-slate-400">Select an application to review its details.</p>) : (<>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <p className="font-mono text-xs text-slate-500">{selectedApplication.id}</p>
                  <h2 className="mt-1 text-lg font-semibold text-white">{products.find(({ id }) => id === selectedApplication.productId)?.name ?? 'Loan application'}</h2>
                </div>
                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200">{statusLabel(selectedApplication.status)}</span>
              </div>

              <dl className="grid gap-x-4 gap-y-3 py-4 text-sm sm:grid-cols-2">
                <div><dt className="text-slate-500">Requested amount</dt><dd className="mt-1 text-slate-200">{formatKes(selectedApplication.requestedAmount)}</dd></div>
                <div><dt className="text-slate-500">Member savings</dt><dd className="mt-1 text-slate-200">{formatKes(selectedApplication.memberSavings)}</dd></div>
                <div><dt className="text-slate-500">Monthly income</dt><dd className="mt-1 text-slate-200">{formatKes(selectedApplication.monthlyIncome)}</dd></div>
                <div><dt className="text-slate-500">Existing deductions</dt><dd className="mt-1 text-slate-200">{formatKes(selectedApplication.existingDeductions)}</dd></div>
              </dl>

              {selectedApplication.latestAssessment && (<div className="border-t border-slate-800 py-4">
                  <h3 className="font-semibold text-white">Policy assessment</h3>
                  <p className="mt-1 text-sm text-amber-200">This is decision support, not an approval or rejection.</p>
                  <div className="mt-3">
                    <CheckRow name="Savings limit" status={selectedApplication.latestAssessment.checks.savings}/>
                    <CheckRow name="Affordability" status={selectedApplication.latestAssessment.checks.affordability}/>
                    <CheckRow name="Guarantor coverage" status={selectedApplication.latestAssessment.checks.guarantorCoverage}/>
                  </div>
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div><dt className="text-slate-500">Estimated monthly instalment</dt><dd className="mt-1 text-slate-200">{formatKes(selectedApplication.latestAssessment.monthlyInstallment)}</dd></div>
                    <div><dt className="text-slate-500">Debt-service ratio</dt><dd className="mt-1 text-slate-200">{selectedApplication.latestAssessment.debtServiceRatio === null ? 'Not available' : `${(selectedApplication.latestAssessment.debtServiceRatio * 100).toFixed(1)}%`}</dd></div>
                  </dl>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{selectedApplication.latestAssessment.explanation}</p>
                  {canAssess && (<button type="button" disabled={submitting} onClick={() => void handleExplanation()} className="mt-3 rounded-lg border border-emerald-500/30 px-3 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/10 disabled:opacity-50">
                      Generate plain-language memo
                    </button>)}
                  {explanation && <p className="mt-3 rounded-lg bg-slate-950 p-3 text-sm leading-6 text-slate-300">{explanation}</p>}
                </div>)}

              {canAssess && ['SUBMITTED', 'UNDER_REVIEW'].includes(selectedApplication.status) && (<button type="button" disabled={submitting} onClick={() => void runAction(`/applications/${encodeURIComponent(selectedApplication.id)}/assess`)} className="w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50">
                  Run deterministic policy checks
                </button>)}

              {canRecommend && selectedApplication.status === 'UNDER_REVIEW' && (<div className="mt-4 space-y-3 border-t border-slate-800 pt-4">
                  <label className="block text-sm text-slate-300">
                    Officer note
                    <textarea value={decisionNote} onChange={(event) => setDecisionNote(event.target.value)} required maxLength={2000} rows={3} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"/>
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" disabled={submitting || !decisionNote.trim()} onClick={() => void runAction(`/applications/${encodeURIComponent(selectedApplication.id)}/recommendation`, { action: 'RECOMMEND', note: decisionNote.trim() })} className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-50">Recommend to committee</button>
                    <button type="button" disabled={submitting || !decisionNote.trim()} onClick={() => void runAction(`/applications/${encodeURIComponent(selectedApplication.id)}/recommendation`, { action: 'REQUEST_INFORMATION', note: decisionNote.trim() })} className="rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-200 disabled:opacity-50">Request information</button>
                  </div>
                </div>)}

              {canDecide && selectedApplication.status === 'RECOMMENDED' && (<div className="mt-4 space-y-3 border-t border-slate-800 pt-4">
                  <p className="text-sm font-semibold text-white">Committee decision</p>
                  <p className="text-sm text-slate-400">Record the committee's decision and a reason. The server enforces the maker-checker rule.</p>
                  <label className="block text-sm text-slate-300">
                    Decision note
                    <textarea value={decisionNote} onChange={(event) => setDecisionNote(event.target.value)} required maxLength={2000} rows={3} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"/>
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" disabled={submitting || !decisionNote.trim()} onClick={() => void runAction(`/applications/${encodeURIComponent(selectedApplication.id)}/decision`, { decision: 'APPROVED', note: decisionNote.trim() })} className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-50">Record committee approval</button>
                    <button type="button" disabled={submitting || !decisionNote.trim()} onClick={() => void runAction(`/applications/${encodeURIComponent(selectedApplication.id)}/decision`, { decision: 'REJECTED', note: decisionNote.trim() })} className="rounded-lg border border-rose-500/40 px-4 py-2.5 text-sm font-semibold text-rose-200 disabled:opacity-50">Record committee rejection</button>
                  </div>
                </div>)}

              {canApply && selectedApplication.status === 'ADDITIONAL_INFORMATION_REQUIRED' && (<div className="mt-4 space-y-3 border-t border-slate-800 pt-4">
                  <label className="block text-sm text-slate-300">
                    Information for the credit officer
                    <textarea value={memberReply} onChange={(event) => setMemberReply(event.target.value)} maxLength={2000} rows={3} className="mt-2 w-full rounded-lg border border-slate-700 bg-[#020810] px-3 py-2.5 text-white"/>
                  </label>
                  <button type="button" disabled={submitting || !memberReply.trim()} onClick={() => void runAction(`/applications/${encodeURIComponent(selectedApplication.id)}/additional-information`, { note: memberReply.trim() })} className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-50">Send information</button>
                </div>)}

              <div className="mt-5 border-t border-slate-800 pt-4">
                <h3 className="font-semibold text-white">Application history</h3>
                {historyError ? <p role="alert" className="mt-2 text-sm text-rose-200">{historyError}</p> : history.length === 0 ? (<p className="mt-2 text-sm text-slate-400">No history entries are available.</p>) : (<ol className="mt-3 space-y-3">
                    {history.map((entry) => (<li key={entry.id} className="border-l-2 border-emerald-500/40 pl-3">
                        <p className="text-sm font-medium text-slate-200">{entry.action.replaceAll('_', ' ')}</p>
                        <p className="mt-1 text-xs text-slate-500">{new Date(entry.createdAt).toLocaleString()}</p>
                        {entry.note && <p className="mt-1 text-sm leading-5 text-slate-400">{entry.note}</p>}
                      </li>))}
                  </ol>)}
              </div>
            </>)}
        </section>
      </div>
    </section>);
}
