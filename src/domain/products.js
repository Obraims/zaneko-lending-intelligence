export const LOAN_PRODUCTS = [
    {
        id: 'development',
        name: 'Development Loan (Demo)',
        description: 'Illustrative loan product for testing the member-to-officer workflow.',
        annualRate: 0.12,
        termOptions: [12, 24, 36],
        policy: {
            savingsMultiplier: 3,
            minimumRetainedIncomeRatio: 0.3,
            guarantorCoverageRatio: 1,
        },
        requirements: [
            'Member savings balance',
            'Monthly income and existing deductions',
            'Requested amount and repayment term',
            'Available guarantor contribution',
        ],
        demonstrationOnly: true,
    },
    {
        id: 'education',
        name: 'Education Loan (Demo)',
        description: 'Illustrative education product using the same transparent demo checks.',
        annualRate: 0.1,
        termOptions: [6, 12, 24],
        policy: {
            savingsMultiplier: 2,
            minimumRetainedIncomeRatio: 0.3,
            guarantorCoverageRatio: 1,
        },
        requirements: [
            'Member savings balance',
            'Monthly income and existing deductions',
            'Requested amount and repayment term',
            'Available guarantor contribution',
        ],
        demonstrationOnly: true,
    },
];
export function getLoanProduct(productId) {
    return LOAN_PRODUCTS.find((product) => product.id === productId);
}
