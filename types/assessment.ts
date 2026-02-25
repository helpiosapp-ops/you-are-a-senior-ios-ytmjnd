
// Exit Ready Assessment Types

export interface AssessmentQuestion {
  id: string;
  section: string;
  question: string;
  tooltip: string;
  type: 'multiple-choice' | 'slider';
  options?: string[];
  weight: number; // 1-10, higher = more important to buyers
  riskCategory: 'deal-killer' | 'negotiation-weakness' | 'cosmetic';
}

export interface AssessmentAnswer {
  questionId: string;
  value: number; // 0-100 normalized score
  rawValue: string | number;
}

export interface AssessmentResult {
  overallScore: number; // 0-100
  riskTier: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  valuationHaircutMin: number; // percentage
  valuationHaircutMax: number; // percentage
  topRedFlags: RedFlag[];
  topFixes: Fix[];
  sectionScores: SectionScore[];
}

export interface RedFlag {
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium';
}

export interface Fix {
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  timeframe: string;
}

export interface SectionScore {
  section: string;
  score: number;
  maxScore: number;
}
