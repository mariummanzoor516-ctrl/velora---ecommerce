export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface AutonomyEvidence {
  quotation: string;
  context: string;
  autonomyLabel: string;
  explanation: string;
  confidence: ConfidenceLevel;
}

export interface ReflectionEvidence {
  quotation: string;
  context: string;
  interpretation: string;
  confidence: ConfidenceLevel;
}

export interface StrategyFrequency {
  strategy: string;
  frequency: number;
  percentage: number;
}

export interface TheoryConnection {
  evidence: string;
  theoryConnection: string;
  explanation: string;
  confidence: ConfidenceLevel;
}

export interface AgentFindings {
  leadSummary?: {
    task: string;
    method: string;
    evidenceSummary: string;
    findings: string;
    confidence: ConfidenceLevel;
  };
  autonomy?: AutonomyEvidence[];
  reflection?: ReflectionEvidence[];
  strategies?: StrategyFrequency[];
  theory?: TheoryConnection[];
  review?: {
    potentialProblems: string[];
    weakEvidenceAlerts: string[];
    ambiguousCases: string[];
    humanVerificationNotes: string[];
  };
}

export interface Dataset {
  content: string;
  wordCount: number;
  fileName?: string;
}
