const REQUIRED_FIELDS = [
    'requestedAmount',
    'memberSavings',
    'monthlyIncome',
    'existingDeductions',
    'guarantorContribution',
    'termMonths',
];
const FIELD_LABELS = {
    requestedAmount: 'Requested loan amount',
    memberSavings: 'Member savings',
    monthlyIncome: 'Monthly income',
    existingDeductions: 'Existing monthly deductions',
    guarantorContribution: 'Guarantor contribution',
    termMonths: 'Repayment term',
};
export class UnderwritingInputError extends Error {
    constructor(message) {
        super(message);
        this.name = 'UnderwritingInputError';
    }
}
export function calculateMonthlyInstallment(principal, annualRate, termMonths) {
    if (!Number.isFinite(principal) || principal < 0) {
        throw new UnderwritingInputError('Requested amount must be a non-negative number.');
    }
    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 1) {
        throw new UnderwritingInputError('Annual rate must be between 0 and 1.');
    }
    if (!Number.isInteger(termMonths) || termMonths < 1 || termMonths > 600) {
        throw new UnderwritingInputError('Repayment term must be a whole number of months.');
    }
    if (principal === 0)
        return 0;
    const monthlyRate = annualRate / 12;
    if (monthlyRate === 0)
        return principal / termMonths;
    return principal * monthlyRate / (1 - (1 + monthlyRate) ** -termMonths);
}
function isPresent(value) {
    return value !== undefined;
}
function checkNonNegative(name, value) {
    if (isPresent(value) && (!Number.isFinite(value) || value < 0)) {
        throw new UnderwritingInputError(`${name} must be a finite, non-negative number.`);
    }
}
export function assessUnderwriting(input, policy, annualRate) {
    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 1) {
        throw new UnderwritingInputError('Annual rate must be between 0 and 1.');
    }
    if (!Number.isFinite(policy.savingsMultiplier) || policy.savingsMultiplier < 0 ||
        !Number.isFinite(policy.minimumRetainedIncomeRatio) ||
        policy.minimumRetainedIncomeRatio < 0 || policy.minimumRetainedIncomeRatio > 1 ||
        !Number.isFinite(policy.guarantorCoverageRatio) ||
        policy.guarantorCoverageRatio < 0 || policy.guarantorCoverageRatio > 1) {
        throw new UnderwritingInputError('The demonstration policy is invalid.');
    }
    for (const field of REQUIRED_FIELDS) {
        checkNonNegative(FIELD_LABELS[field], input[field]);
    }
    if (isPresent(input.monthlyIncome) && input.monthlyIncome <= 0) {
        throw new UnderwritingInputError('Monthly income must be greater than zero.');
    }
    if (isPresent(input.termMonths) && !Number.isInteger(input.termMonths)) {
        throw new UnderwritingInputError('Repayment term must be a whole number of months.');
    }
    if (isPresent(input.requestedAmount) && isPresent(input.termMonths)) {
        calculateMonthlyInstallment(input.requestedAmount, annualRate, input.termMonths);
    }
    const missingInformation = REQUIRED_FIELDS
        .filter((field) => !isPresent(input[field]))
        .map((field) => FIELD_LABELS[field]);
    const monthlyInstallment = isPresent(input.requestedAmount) && isPresent(input.termMonths)
        ? calculateMonthlyInstallment(input.requestedAmount, annualRate, input.termMonths)
        : null;
    const maximumLoanFromSavings = isPresent(input.memberSavings)
        ? input.memberSavings * policy.savingsMultiplier
        : null;
    const remainingMonthlyIncome = isPresent(input.monthlyIncome) &&
        isPresent(input.existingDeductions) &&
        monthlyInstallment !== null
        ? input.monthlyIncome - input.existingDeductions - monthlyInstallment
        : null;
    const retainedIncomeRatio = remainingMonthlyIncome !== null && isPresent(input.monthlyIncome)
        ? remainingMonthlyIncome / input.monthlyIncome
        : null;
    const debtServiceRatio = isPresent(input.monthlyIncome) &&
        isPresent(input.existingDeductions) &&
        monthlyInstallment !== null
        ? (input.existingDeductions + monthlyInstallment) / input.monthlyIncome
        : null;
    if ((maximumLoanFromSavings !== null && !Number.isFinite(maximumLoanFromSavings)) ||
        (monthlyInstallment !== null && !Number.isFinite(monthlyInstallment)) ||
        (debtServiceRatio !== null && !Number.isFinite(debtServiceRatio))) {
        throw new UnderwritingInputError('Financial values exceed the supported calculation range.');
    }
    const requiredGuarantorCoverage = isPresent(input.requestedAmount) && isPresent(input.memberSavings)
        ? Math.max(0, input.requestedAmount - input.memberSavings) * policy.guarantorCoverageRatio
        : null;
    const guarantorShortfall = requiredGuarantorCoverage !== null && isPresent(input.guarantorContribution)
        ? Math.max(0, requiredGuarantorCoverage - input.guarantorContribution)
        : null;
    const checks = {
        savings: maximumLoanFromSavings === null || !isPresent(input.requestedAmount)
            ? 'MISSING'
            : input.requestedAmount <= maximumLoanFromSavings ? 'PASS' : 'FAIL',
        affordability: retainedIncomeRatio === null
            ? 'MISSING'
            : retainedIncomeRatio >= policy.minimumRetainedIncomeRatio ? 'PASS' : 'FAIL',
        guarantorCoverage: guarantorShortfall === null
            ? 'MISSING'
            : guarantorShortfall === 0 ? 'PASS' : 'FAIL',
    };
    const failedChecks = Object.entries(checks)
        .filter(([, status]) => status === 'FAIL')
        .map(([name]) => name);
    const riskIndicators = [
        ...(checks.savings === 'FAIL' ? ['Requested amount exceeds the configured savings-based limit.'] : []),
        ...(checks.affordability === 'FAIL' ? ['Estimated repayment leaves less income than the configured demonstration threshold.'] : []),
        ...(checks.guarantorCoverage === 'FAIL' ? ['Guarantor contribution is below the configured coverage requirement.'] : []),
    ];
    const recommendation = missingInformation.length > 0
        ? 'REQUIRES_ADDITIONAL_INFORMATION'
        : failedChecks.length > 0
            ? 'DOES_NOT_MEET_DEMO_POLICY'
            : 'ELIGIBLE_FOR_FURTHER_REVIEW';
    const explanation = recommendation === 'REQUIRES_ADDITIONAL_INFORMATION'
        ? `Additional information is needed: ${missingInformation.join(', ')}.`
        : recommendation === 'DOES_NOT_MEET_DEMO_POLICY'
            ? `The application does not meet these configured demonstration checks: ${failedChecks.join(', ')}.`
            : 'The application passes the configured demonstration checks and is eligible for human review. This is not a lending approval.';
    return {
        monthlyInstallment,
        maximumLoanFromSavings,
        remainingMonthlyIncome,
        debtServiceRatio,
        retainedIncomeRatio,
        requiredGuarantorCoverage,
        guarantorShortfall,
        checks,
        missingInformation,
        failedChecks,
        riskIndicators,
        recommendation,
        explanation,
    };
}
