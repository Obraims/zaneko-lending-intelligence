export const DEMO_APPLICATION_SAMPLES = [
    {
        key: 'working-capital',
        productId: 'development',
        memberMessage: 'Synthetic sample: working capital for seasonal market inventory. No real applicant data.',
        input: {
            requestedAmount: 100_000,
            memberSavings: 42_000,
            monthlyIncome: 85_000,
            existingDeductions: 8_000,
            guarantorContribution: 60_000,
            termMonths: 24,
        },
    },
    {
        key: 'education-costs',
        productId: 'education',
        memberMessage: 'Synthetic sample: education expenses for term fees. No real applicant data.',
        input: {
            requestedAmount: 32_000,
            memberSavings: 18_000,
            monthlyIncome: 42_000,
            existingDeductions: 13_000,
            guarantorContribution: 8_000,
            termMonths: 12,
        },
    },
];
