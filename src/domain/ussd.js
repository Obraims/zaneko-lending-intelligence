/**
 * USSD menu engine.
 *
 * A USSD gateway sends a member's dialled input and expects a short plain-text
 * reply: "CON" keeps the session open, "END" closes it. This module produces the
 * text and the next screen so the same logic can serve a handset today (through a
 * simulator) and a leased shortcode later, with no rewrite.
 *
 * Scope is deliberately read-only. A USSD session is identified by a phone number
 * that this prototype stores as unverified, so nothing here changes an application.
 */

export const USSD_CODE = '*484#';

const STATUS_TEXT = {
    SUBMITTED: 'Submitted',
    UNDER_REVIEW: 'In review',
    ADDITIONAL_INFORMATION_REQUIRED: 'Needs info from you',
    RECOMMENDED: 'At committee',
    APPROVED: 'Approved',
    REJECTED: 'Not approved',
};

const MAIN_MENU = ['1. Loan status', '2. My next instalment', '3. What the officer needs', '4. Open in the app'].join(
    '\n',
);

function kes(value) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 'not available';
    return `KES ${Math.round(value).toLocaleString('en-KE')}`;
}

function percent(value) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 'not available';
    return `${(value * 100).toFixed(1)}%`;
}

function clip(text, limit) {
    if (typeof text !== 'string') return '';
    const clean = text.trim().replace(/\s+/g, ' ');
    return clean.length > limit ? `${clean.slice(0, limit - 3)}...` : clean;
}

function mainScreen(member, prefix = null) {
    const lines = [prefix, `Zaneko SACCO`, `Hello ${member.firstName || 'member'}`, MAIN_MENU].filter(Boolean);
    return { text: lines.join('\n'), session: { screen: 'main', applicationId: null }, end: false };
}

function latestAssessed(applications) {
    return (
        applications
            .filter(({ latestAssessment }) => latestAssessment)
            .sort((left, right) => String(right.createdAt ?? '').localeCompare(String(left.createdAt ?? '')))[0] ?? null
    );
}

/**
 * @param {{ screen?: string, applicationId?: string | null } | null} session
 * @param {string} input the key the member pressed
 * @param {{ firstName?: string, applications: object[] }} member
 */
export function respond(session, input, member) {
    const screen = session?.screen ?? 'main';
    const applications = member?.applications ?? [];
    const key = String(input ?? '').trim();

    if (screen === 'detail') {
        const application = applications.find(({ id }) => id === session.applicationId);
        if (!application) return mainScreen(member);
        const assessment = application.latestAssessment;
        const lines = [
            `${kes(application.requestedAmount)} over ${application.termMonths} months`,
            `Status: ${STATUS_TEXT[application.status] ?? application.status}`,
            assessment ? `Instalment: ${kes(assessment.monthlyInstallment)}` : 'Policy checks: not run yet',
            assessment ? `Take-home left: ${percent(assessment.retainedIncomeRatio)}` : null,
            '0. Back',
        ].filter(Boolean);
        if (key === '0') return listScreen(member);
        return {
            text: lines.join('\n'),
            session: { screen: 'detail', applicationId: application.id },
            end: false,
        };
    }

    if (screen === 'status') {
        if (key === '0') return mainScreen(member);
        const index = Number(key);
        if (!Number.isInteger(index) || index < 1 || index > applications.length) {
            return listScreen(member, 'Choose a listed number.');
        }
        return respond({ screen: 'detail', applicationId: applications[index - 1].id }, '', member);
    }

    if (screen === 'instalment') {
        if (key === '0') return mainScreen(member);
        const assessed = latestAssessed(applications);
        const lines = assessed
            ? [
                  `Next instalment: ${kes(assessed.latestAssessment.monthlyInstallment)}`,
                  `Debt service ratio: ${percent(assessed.latestAssessment.debtServiceRatio)}`,
                  '0. Back',
              ]
            : ['No policy checks have been run on your application yet.', '0. Back'];
        return { text: lines.join('\n'), session: { screen: 'instalment', applicationId: null }, end: false };
    }

    if (screen === 'information') {
        if (key === '0') return mainScreen(member);
        const waiting = applications.find(({ status }) => status === 'ADDITIONAL_INFORMATION_REQUIRED');
        const asked = waiting?.officerNote ? clip(waiting.officerNote, 120) : null;
        const lines = waiting
            ? [
                  `${kes(waiting.requestedAmount)} application`,
                  asked ? `The officer asked: ${asked}` : 'The officer needs more information from you.',
                  'Reply in the Zaneko app.',
                  '0. Back',
              ]
            : ['Nothing is waiting on you right now.', '0. Back'];
        return {
            text: lines.join('\n'),
            session: { screen: 'information', applicationId: waiting?.id ?? null },
            end: false,
        };
    }

    if (screen === 'app') {
        if (key === '0') return mainScreen(member);
        return {
            text: [
                'Open the Zaneko app or visit the SACCO office to change anything.',
                'A USSD session cannot submit, assess or decide an application.',
            ].join('\n'),
            session: { screen: 'app', applicationId: null },
            end: true,
        };
    }

    // Main menu.
    if (key === '1') return listScreen(member);
    if (key === '2') return respond({ screen: 'instalment' }, '', member);
    if (key === '3') return respond({ screen: 'information' }, '', member);
    if (key === '4') return respond({ screen: 'app' }, '', member);
    if (key === '') return mainScreen(member);
    return mainScreen(member, 'Invalid choice.');
}

function listScreen(member, prefix = null) {
    const applications = member?.applications ?? [];
    if (applications.length === 0) {
        return {
            text: ['You have no loan applications.', MAIN_MENU].join('\n'),
            session: { screen: 'main', applicationId: null },
            end: false,
        };
    }
    const rows = applications.map(
        (application, index) =>
            `${index + 1}) ${kes(application.requestedAmount)} - ${STATUS_TEXT[application.status] ?? application.status}`,
    );
    const lines = [prefix, 'Your applications', ...rows, '0. Back'].filter(Boolean);
    return {
        text: lines.slice(0, 7).join('\n'),
        session: { screen: 'status', applicationId: null },
        end: false,
    };
}
