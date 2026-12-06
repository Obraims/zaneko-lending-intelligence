import { useCallback, useEffect, useMemo, useState } from 'react';
import { assessUnderwriting, UnderwritingInputError } from '../domain/underwriting';
import CommitteeWorkspace from './workflow/CommitteeWorkspace';
import MemberWorkspace from './workflow/MemberWorkspace';
import OfficerWorkspace from './workflow/OfficerWorkspace';

async function requestFromApi(path, init) {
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

function inputFromForm(form) {
    const rawValues = [
        form.requestedAmount,
        form.memberSavings,
        form.monthlyIncome,
        form.existingDeductions,
        form.guarantorContribution,
        form.termMonths,
    ];
    if (rawValues.some((value) => value.trim() === '')) return null;
    const [requestedAmount, memberSavings, monthlyIncome, existingDeductions, guarantorContribution, termMonths] =
        rawValues.map(Number);
    if (
        ![requestedAmount, memberSavings, monthlyIncome, existingDeductions, guarantorContribution, termMonths].every(
            Number.isFinite,
        ) ||
        requestedAmount < 0 ||
        memberSavings < 0 ||
        monthlyIncome <= 0 ||
        existingDeductions < 0 ||
        guarantorContribution < 0 ||
        termMonths < 1 ||
        !Number.isInteger(termMonths)
    ) {
        return null;
    }
    return {
        requestedAmount,
        memberSavings,
        monthlyIncome,
        existingDeductions,
        guarantorContribution,
        termMonths,
    };
}

export default function WorkflowDesk({ client = null }) {
    const [session, setSession] = useState(null);
    const [products, setProducts] = useState([]);
    const [applications, setApplications] = useState([]);
    const [selectedId, setSelectedId] = useState('');
    const [history, setHistory] = useState([]);
    const [historyVersion, setHistoryVersion] = useState(0);
    const [form, setForm] = useState(EMPTY_FORM);
    const [error, setError] = useState('');
    const [historyError, setHistoryError] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [profile, setProfile] = useState(null);
    const [profileError, setProfileError] = useState('');
    const [savingProfile, setSavingProfile] = useState(false);

    const send = useCallback(
        (path, init) => (client ? client.request(path, init) : requestFromApi(path, init)),
        [client],
    );

    const loadApplications = useCallback(async () => {
        const result = await send('/applications');
        setApplications(result.applications);
        setSelectedId((currentId) =>
            currentId && result.applications.some(({ id }) => id === currentId)
                ? currentId
                : (result.applications[0]?.id ?? ''),
        );
    }, [send]);

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const [sessionResult, productsResult] = await Promise.all([
                    send('/session'),
                    client
                        ? send('/loan-products')
                        : fetch('/api/loan-products').then((response) => {
                              if (!response.ok) {
                                  throw new Error('Loan product information could not be loaded.');
                              }
                              return response.json();
                          }),
                ]);
                if (!active) return;
                setSession(sessionResult);
                setProducts(productsResult.products);
                setForm((current) => ({
                    ...current,
                    productId: current.productId || productsResult.products[0]?.id || '',
                    termMonths: current.termMonths || String(productsResult.products[0]?.termOptions[0] ?? ''),
                }));
                await loadApplications();
            } catch (cause) {
                if (active) {
                    setError(
                        cause instanceof Error
                            ? cause.message
                            : 'The application workspace could not be loaded.',
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };
        void load();
        return () => {
            active = false;
        };
    }, [client, loadApplications, send]);

    const selected = applications.find(({ id }) => id === selectedId) ?? null;

    useEffect(() => {
        let active = true;
        setHistoryError('');
        if (!selectedId) {
            setHistory([]);
            return () => {
                active = false;
            };
        }
        send(`/applications/${encodeURIComponent(selectedId)}/history`)
            .then(({ history: records }) => {
                if (active) setHistory(records);
            })
            .catch((cause) => {
                if (active) {
                    setHistoryError(
                        cause instanceof Error ? cause.message : 'Application history could not be loaded.',
                    );
                }
            });
        return () => {
            active = false;
        };
    }, [selectedId, historyVersion, send]);

    useEffect(() => {
        if (session?.role !== 'MEMBER') return undefined;
        let active = true;
        setProfileError('');
        send('/member-profile')
            .then(({ profile: saved }) => {
                if (active) setProfile(saved);
            })
            .catch((cause) => {
                if (active) {
                    setProfileError(
                        cause instanceof Error ? cause.message : 'Your member profile could not be loaded.',
                    );
                }
            });
        return () => {
            active = false;
        };
    }, [session?.role, send]);

    const productOf = useCallback(
        (productId) => products.find((product) => product.id === productId) ?? null,
        [products],
    );

    const selectedProduct = productOf(form.productId);
    const previewInput = inputFromForm(form);
    const preview = useMemo(() => {
        if (!selectedProduct || !previewInput) return null;
        try {
            return {
                assessment: assessUnderwriting(previewInput, selectedProduct.policy, selectedProduct.annualRate),
                error: null,
            };
        } catch (cause) {
            if (cause instanceof UnderwritingInputError) {
                return { assessment: null, error: cause.message };
            }
            throw cause;
        }
    }, [previewInput, selectedProduct]);

    const runAction = async (path, body) => {
        setSubmitting(true);
        setError('');
        try {
            await send(path, {
                method: 'POST',
                ...(body ? { body: JSON.stringify(body) } : {}),
            });
            await loadApplications();
            setHistoryVersion((version) => version + 1);
            return true;
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : 'The requested action could not be completed.');
            return false;
        } finally {
            setSubmitting(false);
        }
    };

    const desk = {
        session,
        products,
        applications,
        selected,
        selectApplication: setSelectedId,
        productOf,
        selectProduct: (productId, defaultTerm) =>
            setForm((current) => ({
                ...current,
                productId,
                termMonths: String(defaultTerm ?? ''),
            })),
        form,
        updateForm: (key, value) => setForm((current) => ({ ...current, [key]: value })),
        preview,
        previewInput,
        submitting,
        error,
        history,
        historyError,
        profile,
        profileError,
        savingProfile,
        saveProfile: async ({ fullName, phoneNumber }) => {
            setSavingProfile(true);
            setProfileError('');
            try {
                const { profile: saved } = await send('/member-profile', {
                    method: 'POST',
                    body: JSON.stringify({ fullName, phoneNumber, membershipConfirmed: true }),
                });
                setProfile(saved);
                return true;
            } catch (cause) {
                setProfileError(
                    cause instanceof Error ? cause.message : 'Your member profile could not be saved.',
                );
                return false;
            } finally {
                setSavingProfile(false);
            }
        },
        submitApplication: async (event) => {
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
                setForm((current) => ({
                    ...EMPTY_FORM,
                    productId: current.productId,
                    termMonths: current.termMonths,
                }));
            }
        },
        runAssessment: (applicationId) =>
            runAction(`/applications/${encodeURIComponent(applicationId)}/assess`),
        generateExplanation: async (applicationId, memberFacing = false) => {
            setSubmitting(true);
            setError('');
            try {
                const result = await send(
                    `/applications/${encodeURIComponent(applicationId)}/explanation`,
                    { method: 'POST' },
                );
                const source = result.source === 'AI' ? 'Gemini explanation' : 'deterministic fallback';
                return memberFacing ? result.explanation : `${result.explanation} (Source: ${source})`;
            } catch (cause) {
                setError(cause instanceof Error ? cause.message : 'The credit memo could not be generated.');
                return null;
            } finally {
                setSubmitting(false);
            }
        },
        recordRecommendation: (applicationId, action, note) =>
            runAction(`/applications/${encodeURIComponent(applicationId)}/recommendation`, {
                action,
                note,
            }),
        recordDecision: (applicationId, decision, note) =>
            runAction(`/applications/${encodeURIComponent(applicationId)}/decision`, {
                decision,
                note,
            }),
        respondToRequest: (applicationId, note) =>
            runAction(`/applications/${encodeURIComponent(applicationId)}/additional-information`, {
                note,
            }),
    };

    if (loading) {
        return <p className="py-12 text-center text-sm text-slate-300">Loading your SACCO applications…</p>;
    }

    if (!session) {
        return (
            <section className="mx-auto max-w-2xl rounded-xl border border-rose-500/30 bg-rose-950/20 p-5" role="alert">
                <h1 className="font-semibold text-white">Account access needs attention</h1>
                <p className="mt-2 text-sm leading-6 text-slate-300">{error}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                    Ask the SACCO administrator to assign your role and SACCO access, then sign in again.
                </p>
            </section>
        );
    }

    if (session.role === 'MEMBER') {
        return <MemberWorkspace desk={desk} />;
    }

    if (session.role === 'LOAN_COMMITTEE') {
        return <CommitteeWorkspace desk={desk} />;
    }

    return <OfficerWorkspace desk={desk} />;
}
