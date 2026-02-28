export interface ProjectInput {
  description: string;
  projectType: string;
  businessObjective: string;
  area: string;
  systems: string;
}

export interface ProjectProposal {
  executiveSummary: string;
  generalObjective: string;
  specificObjectives: string[];
  scope: {
    includes: string[];
    excludes: string[];
  };
  assumptionsAndConstraints: string[];
  wbsAscii: string;
  wbsTable: Array<{
    level0: string;
    level1: string;
    level2: string;
    level3: string;
  }>;
  deliverables: string[];
  milestones: Array<{ name: string; description: string }>;
  risks: Array<{ risk: string; mitigation: string }>;
  kpis: string[];
  pendingValidation: string[];
}
