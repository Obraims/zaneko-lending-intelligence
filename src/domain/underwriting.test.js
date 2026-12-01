import assert from 'node:assert/strict';
import test from 'node:test';
import { assessUnderwriting, calculateMonthlyInstallment, UnderwritingInputError, } from './underwriting';
const policy = {
    savingsMultiplier: 3,
    minimumRetainedIncomeRatio: 0.3,
    guarantorCoverageRatio: 1,
};
const eligibleInput = {
    requestedAmount: 240_000,
    memberSavings: 100_000,
    monthlyIncome: 100_000,
    existingDeductions: 20_000,
    guarantorContribution: 140_000,
    termMonths: 36,
};
test('calculates equal monthly instalment and handles zero interest', () => {
    assert.equal(calculateMonthlyInstallment(12_000, 0, 12), 1_000);
    assert.ok(calculateMonthlyInstallment(120_000, 0.12, 12) > 10_000);
});
test('passes all checks and recommends human review, never automatic approval', () => {
    const result = assessUnderwriting(eligibleInput, policy, 0.12);
    assert.equal(result.checks.savings, 'PASS');
    assert.equal(result.checks.affordability, 'PASS');
    assert.equal(result.checks.guarantorCoverage, 'PASS');
    assert.ok(result.debtServiceRatio !== null && result.debtServiceRatio > 0);
    assert.equal(result.recommendation, 'ELIGIBLE_FOR_FURTHER_REVIEW');
    assert.match(result.explanation, /not a lending approval/i);
});
test('fails the savings check at amounts above the configured limit', () => {
    const result = assessUnderwriting({ ...eligibleInput, requestedAmount: 300_001 }, policy, 0);
    assert.equal(result.maximumLoanFromSavings, 300_000);
    assert.equal(result.checks.savings, 'FAIL');
    assert.equal(result.recommendation, 'DOES_NOT_MEET_DEMO_POLICY');
});
test('fails affordability at the exact configured boundary when below it', () => {
    const result = assessUnderwriting({ ...eligibleInput, monthlyIncome: 10_000, existingDeductions: 4_000, requestedAmount: 36_000, termMonths: 12 }, { ...policy, minimumRetainedIncomeRatio: 0.3 }, 0);
    assert.equal(result.retainedIncomeRatio, 0.3);
    assert.equal(result.checks.affordability, 'PASS');
    const belowBoundary = assessUnderwriting({ ...eligibleInput, monthlyIncome: 10_000, existingDeductions: 4_001, requestedAmount: 36_000, termMonths: 12 }, { ...policy, minimumRetainedIncomeRatio: 0.3 }, 0);
    assert.equal(belowBoundary.checks.affordability, 'FAIL');
});
test('calculates guarantor shortfall and flags it', () => {
    const result = assessUnderwriting({ ...eligibleInput, guarantorContribution: 100_000 }, policy, 0);
    assert.equal(result.requiredGuarantorCoverage, 140_000);
    assert.equal(result.guarantorShortfall, 40_000);
    assert.equal(result.checks.guarantorCoverage, 'FAIL');
});
test('reports missing information instead of treating absent values as zero', () => {
    const result = assessUnderwriting({ requestedAmount: 10_000 }, policy, 0.12);
    assert.equal(result.recommendation, 'REQUIRES_ADDITIONAL_INFORMATION');
    assert.ok(result.missingInformation.includes('Member savings'));
    assert.equal(result.checks.savings, 'MISSING');
});
test('rejects invalid financial values and policy configuration', () => {
    assert.throws(() => assessUnderwriting({ ...eligibleInput, requestedAmount: -1 }, policy, 0.12), UnderwritingInputError);
    assert.throws(() => assessUnderwriting(eligibleInput, { ...policy, savingsMultiplier: -1 }, 0.12), UnderwritingInputError);
    assert.throws(() => assessUnderwriting({}, policy, -0.01), UnderwritingInputError);
});
