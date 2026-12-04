import { getLoanProduct, LOAN_PRODUCTS } from './products.js';
import { assessUnderwriting, UnderwritingInputError } from './underwriting.js';
import { respond as respondToUssd } from './ussd.js';

export const DEMO_SACCO_ID = 'zaneko-demo-prototype';

export const DEMO_ROLES = [
    {
        role: 'MEMBER',
        uid: 'demo-member-amina',
        label: 'Member',
        person: 'Amina Wekesa',
        description: 'Applies for a loan, sees the indicative policy pre-check, and answers information requests.',
    },
    {
        role: 'CREDIT_OFFICER',
        uid: 'demo-officer-peter',
        label: 'Credit officer',
        person: 'Peter Otieno',
        description: 'Runs the deterministic policy checks and records a recommendation.',
    },
    {
        role: 'LOAN_COMMITTEE',
        uid: 'demo-committee-grace',
        label: 'Loan committee',
        person: 'Grace Wanjiku',
        description: 'Records the committee decision on a recommended application.',
    },
];

const PEOPLE_BY_ROLE = new Map(DEMO_ROLES.map((person) => [person.role, person]));

const SEED_PROFILES = [
    {
        uid: PEOPLE_BY_ROLE.get('MEMBER').uid,
        saccoId: DEMO_SACCO_ID,
        fullName: 'Amina Wekesa',
        phoneNumber: '+254712345678',
        membershipConfirmed: true,
        phoneNumberVerified: false,
    },
];

const SEED_APPLICATIONS = [
    {
        key: 'under-review',
        productId: 'development',
        status: 'UNDER_REVIEW',
        memberMessage: 'Working capital for market inventory ahead of the school term.',
        input: {
            requestedAmount: 100000,
            memberSavings: 42000,
            monthlyIncome: 85000,
            existingDeductions: 8000,
            guarantorContribution: 60000,
            termMonths: 24,
        },
    },
    {
        key: 'recommended',
        productId: 'education',
        status: 'RECOMMENDED',
        memberMessage: 'Term fees for two dependants.',
        input: {
            requestedAmount: 32000,
            memberSavings: 18000,
            monthlyIncome: 42000,
            existingDeductions: 13000,
            guarantorContribution: 8000,
            termMonths: 12,
        },
    },
    {
        key: 'information-requested',
        productId: 'development',
        status: 'ADDITIONAL_INFORMATION_REQUIRED',
        memberMessage: 'Restocking a small shop before the harvest season.',
        input: {
            requestedAmount: 60000,
            memberSavings: 24000,
            monthlyIncome: 52000,
            existingDeductions: 15000,
            guarantorContribution: 12000,
            termMonths: 36,
        },
    },
];

function readNote(note, field = 'Note') {
    if (typeof note !== 'string' || !note.trim()) {
        throw new UnderwritingInputError(`${field} is required.`);
    }
    if (note.trim().length > 2000) {
        throw new UnderwritingInputError(`${field} must be 2,000 characters or fewer.`);
    }
    return note.trim();
}

function buildSeedApplications(createdAt) {
    const applications = [];
    const history = [];
    const memberUid = PEOPLE_BY_ROLE.get('MEMBER').uid;
    const officerUid = PEOPLE_BY_ROLE.get('CREDIT_OFFICER').uid;

    for (const seed of SEED_APPLICATIONS) {
        const product = getLoanProduct(seed.productId);
        if (!product) {
            throw new Error(`Unknown demo product: ${seed.productId}.`);
        }
        const applicationId = `demo-${seed.key}`;
        const assessment = assessUnderwriting(seed.input, product.policy, product.annualRate);
        const hasAssessment = seed.status !== 'SUBMITTED';

        applications.push({
            ...seed.input,
            id: applicationId,
            memberUid,
            saccoId: DEMO_SACCO_ID,
            productId: seed.productId,
            status: seed.status,
            memberMessage: seed.memberMessage,
            latestAssessment: hasAssessment
                ? { ...assessment, id: `${applicationId}-assessment`, createdAt, officerUid }
                : null,
            officerNote: null,
            recommendedByUid: seed.status === 'RECOMMENDED' ? officerUid : null,
            createdAt,
            updatedAt: createdAt,
        });

        history.push({
            id: `${applicationId}-submitted`,
            applicationId,
            actorUid: memberUid,
            action: 'APPLICATION_SUBMITTED',
            fromStatus: null,
            toStatus: 'SUBMITTED',
            note: seed.memberMessage,
            createdAt,
        });

        if (hasAssessment) {
            history.push({
                id: `${applicationId}-assessed`,
                applicationId,
                actorUid: officerUid,
                action: 'ASSESSED',
                fromStatus: 'SUBMITTED',
                toStatus: 'UNDER_REVIEW',
                note: 'Deterministic policy checks recorded.',
                createdAt,
            });
        }
        if (seed.status === 'RECOMMENDED') {
            history.push({
                id: `${applicationId}-recommended`,
                applicationId,
                actorUid: officerUid,
                action: 'RECOMMENDED_TO_COMMITTEE',
                fromStatus: 'UNDER_REVIEW',
                toStatus: 'RECOMMENDED',
                note: 'Affordability and guarantor checks pass; forwarded to the loan committee.',
                createdAt,
            });
        }
        if (seed.status === 'ADDITIONAL_INFORMATION_REQUIRED') {
            history.push({
                id: `${applicationId}-requested`,
                applicationId,
                actorUid: officerUid,
                action: 'INFORMATION_REQUESTED',
                fromStatus: 'UNDER_REVIEW',
                toStatus: 'ADDITIONAL_INFORMATION_REQUIRED',
                note: 'Please confirm the guarantor contribution and provide a recent payslip.',
                createdAt,
            });
        }
    }

    return { applications, history };
}

/**
 * In-memory stand-in for the Express workflow API. It accepts the same paths and
 * bodies the signed-in application uses, so the public demo renders the real screens
 * against synthetic records without a Firebase account or a server round trip.
 */
export function createDemoWorkspace({ now = () => new Date().toISOString() } = {}) {
    const startedAt = now();
    const seed = buildSeedApplications(startedAt);
    let role = 'MEMBER';
    let applications = seed.applications;
    let history = seed.history;
    let profiles = SEED_PROFILES.map((profile) => ({
        ...profile,
        createdAt: startedAt,
        updatedAt: startedAt,
    }));
    let sequence = 0;

    const actor = () => PEOPLE_BY_ROLE.get(role);
    const nextId = (prefix) => {
        sequence += 1;
        return `${prefix}-${sequence}`;
    };

    const requireRole = (...allowed) => {
        if (!allowed.includes(role)) {
            throw new Error('Your demo role cannot perform this action.');
        }
    };

    const readableApplication = (applicationId) => {
        const application = applications.find(({ id }) => id === applicationId);
        if (!application) {
            throw new Error('Application not found.');
        }
        if (role === 'MEMBER' && application.memberUid !== actor().uid) {
            throw new Error('Application not found.');
        }
        return application;
    };

    const save = (updated) => {
        applications = applications.map((application) =>
            application.id === updated.id ? updated : application,
        );
        return updated;
    };

    const record = (application, { action, fromStatus, toStatus, note }) => {
        history = [
            ...history,
            {
                id: nextId('demo-event'),
                applicationId: application.id,
                actorUid: actor().uid,
                action,
                fromStatus,
                toStatus,
                note,
                createdAt: now(),
            },
        ];
    };

    const transition = (application, allowedFrom, toStatus, action, note, extra = {}) => {
        if (!allowedFrom.includes(application.status)) {
            throw new Error(
                `This application cannot be actioned while it is ${application.status.replaceAll('_', ' ').toLowerCase()}.`,
            );
        }
        const updated = save({ ...application, ...extra, status: toStatus, updatedAt: now() });
        record(updated, { action, fromStatus: application.status, toStatus, note });
        return updated;
    };

    async function request(path, init = {}) {
        const method = (init.method ?? 'GET').toUpperCase();
        const body = typeof init.body === 'string' ? JSON.parse(init.body) : {};

        if (method === 'GET' && path === '/session') {
            return { uid: actor().uid, role, saccoId: DEMO_SACCO_ID };
        }

        if (path === '/member-profile') {
            if (role !== 'MEMBER') {
                throw new Error('Member profiles are available only to member accounts.');
            }
            if (method === 'GET') {
                return { profile: profiles.find((profile) => profile.uid === actor().uid) ?? null };
            }
            if (method === 'POST') {
                const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
                const phoneNumber = typeof body.phoneNumber === 'string'
                    ? body.phoneNumber.trim().replace(/[\s()-]/g, '')
                    : '';
                if (fullName.length < 2 || fullName.length > 120) {
                    throw new Error('Full name must be between 2 and 120 characters.');
                }
                if (!/^\+[1-9]\d{7,14}$/.test(phoneNumber)) {
                    throw new Error(
                        'Enter a valid phone number in international format, for example +254712345678.',
                    );
                }
                const existing = profiles.find((profile) => profile.uid === actor().uid);
                const profile = {
                    uid: actor().uid,
                    saccoId: DEMO_SACCO_ID,
                    fullName,
                    phoneNumber,
                    membershipConfirmed: true,
                    phoneNumberVerified: false,
                    createdAt: existing?.createdAt ?? now(),
                    updatedAt: now(),
                };
                profiles = [...profiles.filter((entry) => entry.uid !== profile.uid), profile];
                return { profile };
            }
        }

        if (method === 'GET' && path === '/loan-products') {
            return { products: LOAN_PRODUCTS };
        }

        if (method === 'GET' && path === '/applications') {
            return {
                applications:
                    role === 'MEMBER'
                        ? applications.filter((application) => application.memberUid === actor().uid)
                        : applications,
            };
        }

        const historyMatch = method === 'GET' && path.match(/^\/applications\/([^/]+)\/history$/);
        if (historyMatch) {
            const application = readableApplication(decodeURIComponent(historyMatch[1]));
            return {
                history: history.filter((entry) => entry.applicationId === application.id),
            };
        }

        if (method === 'POST' && path === '/applications') {
            requireRole('MEMBER');
            const product = getLoanProduct(body.productId);
            if (!product) {
                throw new UnderwritingInputError('Choose an available demonstration loan product.');
            }
            const input = {
                requestedAmount: Number(body.requestedAmount),
                memberSavings: Number(body.memberSavings),
                monthlyIncome: Number(body.monthlyIncome),
                existingDeductions: Number(body.existingDeductions),
                guarantorContribution: Number(body.guarantorContribution),
                termMonths: Number(body.termMonths),
            };
            assessUnderwriting(input, product.policy, product.annualRate);
            const createdAt = now();
            const application = {
                ...input,
                id: nextId('demo-application'),
                memberUid: actor().uid,
                saccoId: DEMO_SACCO_ID,
                productId: product.id,
                status: 'SUBMITTED',
                memberMessage: typeof body.memberMessage === 'string' ? body.memberMessage : '',
                latestAssessment: null,
                officerNote: null,
                recommendedByUid: null,
                createdAt,
                updatedAt: createdAt,
            };
            applications = [application, ...applications];
            record(application, {
                action: 'APPLICATION_SUBMITTED',
                fromStatus: null,
                toStatus: 'SUBMITTED',
                note: application.memberMessage,
            });
            return { application };
        }

        const actionMatch = method === 'POST'
            && path.match(/^\/applications\/([^/]+)\/(assess|explanation|recommendation|additional-information|decision)$/);
        if (actionMatch) {
            const application = readableApplication(decodeURIComponent(actionMatch[1]));
            const action = actionMatch[2];

            if (action === 'assess') {
                requireRole('CREDIT_OFFICER');
                if (!['SUBMITTED', 'UNDER_REVIEW'].includes(application.status)) {
                    throw new Error('This application cannot be assessed in its current status.');
                }
                const product = getLoanProduct(application.productId);
                if (!product) {
                    throw new Error('The application references an unavailable loan product.');
                }
                const assessment = {
                    ...assessUnderwriting(application, product.policy, product.annualRate),
                    id: nextId('demo-assessment'),
                    createdAt: now(),
                    officerUid: actor().uid,
                };
                const updated = save({
                    ...application,
                    latestAssessment: assessment,
                    status: application.status === 'SUBMITTED' ? 'UNDER_REVIEW' : application.status,
                    updatedAt: now(),
                });
                if (application.status === 'SUBMITTED') {
                    record(updated, {
                        action: 'ASSESSED',
                        fromStatus: 'SUBMITTED',
                        toStatus: 'UNDER_REVIEW',
                        note: 'Deterministic policy checks recorded.',
                    });
                }
                return { application: updated, assessment };
            }

            if (action === 'explanation') {
                if (!application.latestAssessment) {
                    throw new Error('Run an assessment before requesting an explanation.');
                }
                return {
                    explanation: application.latestAssessment.explanation,
                    source: 'DETERMINISTIC_FALLBACK',
                };
            }

            if (action === 'recommendation') {
                requireRole('CREDIT_OFFICER');
                const note = readNote(body.note, 'Officer note');
                if (!['RECOMMEND', 'REQUEST_INFORMATION'].includes(body.action)) {
                    throw new Error('Choose RECOMMEND or REQUEST_INFORMATION.');
                }
                const recommending = body.action === 'RECOMMEND';
                const updated = transition(
                    application,
                    ['UNDER_REVIEW'],
                    recommending ? 'RECOMMENDED' : 'ADDITIONAL_INFORMATION_REQUIRED',
                    recommending ? 'RECOMMENDED_TO_COMMITTEE' : 'INFORMATION_REQUESTED',
                    note,
                    {
                        officerNote: note,
                        recommendedByUid: recommending ? actor().uid : application.recommendedByUid,
                    },
                );
                return { application: updated };
            }

            if (action === 'additional-information') {
                requireRole('MEMBER');
                const note = readNote(body.note, 'Information');
                const updated = transition(
                    application,
                    ['ADDITIONAL_INFORMATION_REQUIRED'],
                    'SUBMITTED',
                    'MEMBER_RESPONDED',
                    note,
                );
                return { application: updated };
            }

            requireRole('LOAN_COMMITTEE');
            const note = readNote(body.note, 'Decision note');
            if (!['APPROVED', 'REJECTED'].includes(body.decision)) {
                throw new Error('Choose APPROVED or REJECTED.');
            }
            if (!application.recommendedByUid) {
                throw new Error('A committee decision requires a recorded officer recommendation.');
            }
            if (application.recommendedByUid === actor().uid) {
                throw new Error(
                    'The person who recommended this application cannot record its committee decision.',
                );
            }
            const updated = transition(
                application,
                ['RECOMMENDED'],
                body.decision,
                body.decision === 'APPROVED' ? 'COMMITTEE_APPROVED' : 'COMMITTEE_REJECTED',
                note,
            );
            return { application: updated };
        }

        throw new Error(`The demo does not respond to ${method} ${path}.`);
    }

    return {
        request,
        /**
         * Drives the feature-phone menu over the same records the member desk reads.
         * Always acts as the member: a USSD caller is identified by phone number, not
         * by the demo role currently selected on screen.
         */
        ussd({ session = null, input = '' } = {}) {
            const memberUid = PEOPLE_BY_ROLE.get('MEMBER').uid;
            const profile = profiles.find((entry) => entry.uid === memberUid);
            return respondToUssd(session, input, {
                firstName: profile?.fullName?.split(' ')[0] ?? 'member',
                applications: applications.filter((application) => application.memberUid === memberUid),
            });
        },
        setRole(nextRole) {
            if (!PEOPLE_BY_ROLE.has(nextRole)) {
                throw new Error(`Unknown demo role: ${nextRole}`);
            }
            role = nextRole;
        },
        getRole: () => role,
    };
}
