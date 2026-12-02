export function summarizeApplications(applications) {
    const ratios = applications
        .map(({ latestAssessment }) => latestAssessment?.debtServiceRatio)
        .filter((ratio) => typeof ratio === 'number' && Number.isFinite(ratio));
    const amounts = applications.map(({ requestedAmount }) => requestedAmount);
    const hasCompleteAmounts = amounts.every((amount) => typeof amount === 'number' && Number.isFinite(amount));
    return {
        applicationCount: applications.length,
        requestedAmountTotal: hasCompleteAmounts
            ? amounts.reduce((total, amount) => total + (amount ?? 0), 0)
            : null,
        pendingCommitteeCount: applications.filter(({ status }) => status === 'RECOMMENDED').length,
        averageAssessedDsr: ratios.length
            ? ratios.reduce((total, ratio) => total + ratio, 0) / ratios.length
            : null,
        assessedApplicationCount: ratios.length,
    };
}
