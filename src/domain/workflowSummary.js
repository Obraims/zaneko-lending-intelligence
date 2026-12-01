/** Counts the policy-check outcomes and decision states visible to one role. */
export function summarizeCompliance(applications) {
    const checkCounts = { checkPassCount: 0, checkFailCount: 0, checkMissingCount: 0 };
    let assessedApplicationCount = 0;

    for (const { latestAssessment } of applications) {
        if (!latestAssessment) continue;
        assessedApplicationCount += 1;
        for (const status of Object.values(latestAssessment.checks ?? {})) {
            if (status === 'PASS') checkCounts.checkPassCount += 1;
            else if (status === 'FAIL') checkCounts.checkFailCount += 1;
            else checkCounts.checkMissingCount += 1;
        }
    }

    return {
        applicationCount: applications.length,
        assessedApplicationCount,
        ...checkCounts,
        awaitingDecisionCount: applications.filter(({ status }) => status === 'RECOMMENDED').length,
        decidedCount: applications.filter(({ status }) => status === 'APPROVED' || status === 'REJECTED')
            .length,
        informationRequestCount: applications.filter(
            ({ status }) => status === 'ADDITIONAL_INFORMATION_REQUIRED',
        ).length,
    };
}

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
