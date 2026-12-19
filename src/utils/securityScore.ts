export interface ReadinessInputs {
  completedChecklistCount: number;
  totalChecklistCount: number;
  completedAcademyModules: number;
  totalAcademyModules: number;
  mfaEnabledConfirmed: boolean;
  scansPerformed: number;
}

export interface ReadinessSummary {
  score: number | null; // null when the user has not completed any action yet
  completedActions: number;
  totalPossibleActions: number;
  checklistPercent: number;
  academyPercent: number;
}

export function calculateSafetyReadiness(inputs: ReadinessInputs): ReadinessSummary {
  const checklistRatio =
    inputs.totalChecklistCount > 0
      ? Math.min(1, inputs.completedChecklistCount / inputs.totalChecklistCount)
      : 0;
  const academyRatio =
    inputs.totalAcademyModules > 0
      ? Math.min(1, inputs.completedAcademyModules / inputs.totalAcademyModules)
      : 0;

  const completedActions =
    inputs.completedChecklistCount +
    inputs.completedAcademyModules +
    (inputs.scansPerformed > 0 ? 1 : 0);
  const totalPossibleActions =
    inputs.totalChecklistCount + inputs.totalAcademyModules + 1;

  if (completedActions === 0) {
    return {
      score: null,
      completedActions: 0,
      totalPossibleActions,
      checklistPercent: 0,
      academyPercent: 0,
    };
  }

  // Weighted strictly from verifiable user actions: 55% checklist, 40% academy, 5% first scan completed
  const weighted =
    checklistRatio * 55 +
    academyRatio * 40 +
    (inputs.scansPerformed > 0 ? 5 : 0);

  return {
    score: Math.round(weighted),
    completedActions,
    totalPossibleActions,
    checklistPercent: Math.round(checklistRatio * 100),
    academyPercent: Math.round(academyRatio * 100),
  };
}
