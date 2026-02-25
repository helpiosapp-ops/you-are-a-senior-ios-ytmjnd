
import { AssessmentQuestion, AssessmentAnswer, AssessmentResult, RedFlag, Fix, SectionScore } from '@/types/assessment';
import { assessmentQuestions } from '@/data/assessmentQuestions';

// Exit Ready Scoring Engine
// Deterministic scoring model for business acquisition readiness

export function calculateAssessmentScore(answers: AssessmentAnswer[]): AssessmentResult {
  console.log('Calculating assessment score with answers:', answers.length);
  
  // Calculate weighted score
  let totalWeightedScore = 0;
  let totalWeight = 0;
  const sectionScoresMap: { [key: string]: { score: number; maxScore: number } } = {};

  answers.forEach(answer => {
    const question = assessmentQuestions.find(q => q.id === answer.questionId);
    if (!question) return;

    const weightedScore = (answer.value / 100) * question.weight;
    totalWeightedScore += weightedScore;
    totalWeight += question.weight;

    // Track section scores
    if (!sectionScoresMap[question.section]) {
      sectionScoresMap[question.section] = { score: 0, maxScore: 0 };
    }
    sectionScoresMap[question.section].score += weightedScore;
    sectionScoresMap[question.section].maxScore += question.weight;
  });

  const overallScore = totalWeight > 0 ? Math.round((totalWeightedScore / totalWeight) * 100) : 0;
  console.log('Overall score calculated:', overallScore);

  // Determine risk tier
  let riskTier: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  let valuationHaircutMin: number;
  let valuationHaircutMax: number;

  if (overallScore >= 75) {
    riskTier = 'Low Risk';
    valuationHaircutMin = 0;
    valuationHaircutMax = 15;
  } else if (overallScore >= 50) {
    riskTier = 'Moderate Risk';
    valuationHaircutMin = 15;
    valuationHaircutMax = 40;
  } else {
    riskTier = 'High Risk';
    valuationHaircutMin = 40;
    valuationHaircutMax = 70;
  }

  // Identify red flags
  const redFlags = identifyRedFlags(answers);
  
  // Generate fixes
  const fixes = generateFixes(answers);

  // Convert section scores
  const sectionScores: SectionScore[] = Object.entries(sectionScoresMap).map(([section, data]) => ({
    section,
    score: Math.round((data.score / data.maxScore) * 100),
    maxScore: 100,
  }));

  return {
    overallScore,
    riskTier,
    valuationHaircutMin,
    valuationHaircutMax,
    topRedFlags: redFlags.slice(0, 5),
    topFixes: fixes.slice(0, 5),
    sectionScores,
  };
}

function identifyRedFlags(answers: AssessmentAnswer[]): RedFlag[] {
  const redFlags: RedFlag[] = [];

  answers.forEach(answer => {
    const question = assessmentQuestions.find(q => q.id === answer.questionId);
    if (!question) return;

    // Low scores on high-weight questions = red flags
    if (answer.value < 40 && question.weight >= 8) {
      let severity: 'critical' | 'high' | 'medium' = 'medium';
      if (question.riskCategory === 'deal-killer') severity = 'critical';
      else if (question.weight >= 9) severity = 'high';

      redFlags.push({
        title: getRedFlagTitle(question.id),
        description: getRedFlagDescription(question.id),
        severity,
      });
    }
  });

  // Sort by severity
  const severityOrder = { critical: 0, high: 1, medium: 2 };
  return redFlags.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
}

function generateFixes(answers: AssessmentAnswer[]): Fix[] {
  const fixes: Fix[] = [];

  answers.forEach(answer => {
    const question = assessmentQuestions.find(q => q.id === answer.questionId);
    if (!question) return;

    // Low scores = opportunities for improvement
    if (answer.value < 60) {
      let impact: 'high' | 'medium' | 'low' = 'low';
      if (question.weight >= 9) impact = 'high';
      else if (question.weight >= 7) impact = 'medium';

      fixes.push({
        title: getFixTitle(question.id),
        description: getFixDescription(question.id),
        impact,
        timeframe: getFixTimeframe(question.id),
      });
    }
  });

  // Sort by impact
  const impactOrder = { high: 0, medium: 1, low: 2 };
  return fixes.sort((a, b) => impactOrder[a.impact] - impactOrder[b.impact]);
}

// Red flag titles and descriptions
function getRedFlagTitle(questionId: string): string {
  const titles: { [key: string]: string } = {
    'fin-1': 'Low Revenue',
    'fin-2': 'Weak Profit Margins',
    'fin-3': 'Revenue Volatility',
    'fin-4': 'Unverified Financials',
    'fin-5': 'High Debt Load',
    'rev-1': 'Customer Concentration Risk',
    'rev-2': 'Top 3 Customer Dependency',
    'rev-3': 'Small Customer Base',
    'rev-4': 'High Customer Churn',
    'found-1': 'Founder Dependency',
    'found-2': 'No Management Team',
    'found-3': 'Personal Relationship Dependency',
    'found-4': 'Founder Overwork',
    'ops-1': 'No Documentation',
    'ops-2': 'Manual Processes',
    'ops-3': 'Weak Customer Support',
    'ops-4': 'No Performance Tracking',
    'legal-1': 'Improper Legal Structure',
    'legal-2': 'IP Ownership Issues',
    'legal-3': 'No Customer Contracts',
    'legal-4': 'Compliance Gaps',
    'growth-1': 'Declining Growth',
    'growth-2': 'Single Marketing Channel',
    'growth-3': 'Rising Acquisition Costs',
    'growth-4': 'No Innovation Pipeline',
  };
  return titles[questionId] || 'Business Risk Identified';
}

function getRedFlagDescription(questionId: string): string {
  const descriptions: { [key: string]: string } = {
    'fin-1': 'Revenue is below typical acquisition thresholds. Most buyers target businesses with at least $500K ARR.',
    'fin-2': 'Low margins reduce valuation multiples. Buyers pay for profit, not revenue.',
    'fin-3': 'Unpredictable revenue makes forecasting difficult and increases buyer risk.',
    'fin-4': 'Unaudited or informal books create trust issues and delay due diligence.',
    'fin-5': 'High debt reduces enterprise value and complicates deal structure.',
    'rev-1': 'Over-reliance on one customer is a critical deal risk. Losing them could collapse the business.',
    'rev-2': 'Top customer concentration makes the business fragile and reduces valuation.',
    'rev-3': 'Small customer base limits diversification and increases risk.',
    'rev-4': 'High churn signals product-market fit issues and reduces lifetime value.',
    'found-1': 'Business cannot operate without you. This is a job, not a sellable asset.',
    'found-2': 'No team means the business is not transferable. Buyers need continuity.',
    'found-3': 'Personal relationships do not transfer. Buyers need systematic sales processes.',
    'found-4': 'Working 60+ hours signals the business is not systematized or scalable.',
    'ops-1': 'No SOPs means the business cannot be transferred. Documentation is essential.',
    'ops-2': 'Manual processes are inefficient and difficult to scale or transfer.',
    'ops-3': 'Weak support risks customer satisfaction post-acquisition.',
    'ops-4': 'No KPIs makes it hard to evaluate performance or identify issues.',
    'legal-1': 'Sole proprietorships are difficult to sell. Proper entity structure is required.',
    'legal-2': 'IP disputes or unclear ownership can kill deals or create liability.',
    'legal-3': 'No contracts create legal risk and make customer relationships fragile.',
    'legal-4': 'Compliance issues create liability for buyers and reduce valuation.',
    'growth-1': 'Declining growth signals market saturation or competitive pressure.',
    'growth-2': 'Single-channel dependency is risky. Algorithm changes or competition can kill growth.',
    'growth-3': 'Rising CAC reduces profitability and signals inefficiency.',
    'growth-4': 'No roadmap signals stagnation. Buyers want future growth potential.',
  };
  return descriptions[questionId] || 'This area needs improvement to increase acquisition readiness.';
}

// Fix titles and descriptions
function getFixTitle(questionId: string): string {
  const titles: { [key: string]: string } = {
    'fin-1': 'Grow Revenue to $500K+ ARR',
    'fin-2': 'Improve Profit Margins',
    'fin-3': 'Stabilize Revenue Streams',
    'fin-4': 'Get CPA-Prepared Financials',
    'fin-5': 'Reduce Debt Load',
    'rev-1': 'Diversify Customer Base',
    'rev-2': 'Reduce Top 3 Concentration',
    'rev-3': 'Expand Customer Acquisition',
    'rev-4': 'Reduce Customer Churn',
    'found-1': 'Systematize Operations',
    'found-2': 'Hire Key Team Members',
    'found-3': 'Build Sales Systems',
    'found-4': 'Reduce Founder Hours',
    'ops-1': 'Document All Processes',
    'ops-2': 'Automate Key Workflows',
    'ops-3': 'Improve Support Process',
    'ops-4': 'Implement KPI Tracking',
    'legal-1': 'Form Proper Legal Entity',
    'legal-2': 'Secure IP Ownership',
    'legal-3': 'Create Customer Contracts',
    'legal-4': 'Ensure Full Compliance',
    'growth-1': 'Accelerate Growth Rate',
    'growth-2': 'Diversify Marketing Channels',
    'growth-3': 'Optimize CAC Efficiency',
    'growth-4': 'Build Product Roadmap',
  };
  return titles[questionId] || 'Improve This Area';
}

function getFixDescription(questionId: string): string {
  const descriptions: { [key: string]: string } = {
    'fin-1': 'Focus on sales and marketing to reach $500K ARR minimum. This is the threshold where most buyers become interested.',
    'fin-2': 'Cut costs, raise prices, or improve efficiency to reach 20%+ margins. Higher margins = higher multiples.',
    'fin-3': 'Move to recurring revenue models (subscriptions, retainers) to create predictability.',
    'fin-4': 'Hire a CPA to prepare clean, audited financials. This is non-negotiable for serious buyers.',
    'fin-5': 'Pay down debt or refinance to reduce liabilities. Lower debt = higher enterprise value.',
    'rev-1': 'No customer should represent more than 10% of revenue. Actively acquire new customers.',
    'rev-2': 'Diversify revenue sources. Aim for top 3 customers to represent less than 30% of revenue.',
    'rev-3': 'Invest in marketing and sales to grow customer count. More customers = less risk.',
    'rev-4': 'Improve product, support, and onboarding to reduce churn below 10% annually.',
    'found-1': 'Document processes, hire team members, and delegate tasks. The business must run without you.',
    'found-2': 'Hire a manager or key employees to handle operations, sales, or support.',
    'found-3': 'Build CRM systems, sales scripts, and processes so sales are not dependent on personal relationships.',
    'found-4': 'Delegate tasks and systematize operations to reduce your hours to under 20/week.',
    'ops-1': 'Create SOPs for all key processes. Use tools like Notion, Google Docs, or Trainual.',
    'ops-2': 'Implement automation tools (Zapier, Make) to reduce manual work and improve efficiency.',
    'ops-3': 'Set up ticketing systems, response templates, and support metrics to improve customer experience.',
    'ops-4': 'Track key metrics (MRR, churn, CAC, LTV) in dashboards. Data-driven businesses command higher multiples.',
    'legal-1': 'Form an LLC or C-Corp with proper operating agreements. Consult a business attorney.',
    'legal-2': 'Register trademarks, secure copyrights, and ensure all IP is owned by the business entity.',
    'legal-3': 'Create standard contracts and terms of service. Have them reviewed by a lawyer.',
    'legal-4': 'Audit compliance with GDPR, tax laws, and industry regulations. Fix gaps immediately.',
    'growth-1': 'Invest in marketing, product development, or new markets to accelerate growth to 15%+ YoY.',
    'growth-2': 'Test new channels (SEO, content, partnerships, paid ads) to reduce single-channel risk.',
    'growth-3': 'Optimize conversion funnels, improve targeting, or test new channels to lower CAC.',
    'growth-4': 'Create a 12-month product roadmap with clear milestones and innovation initiatives.',
  };
  return descriptions[questionId] || 'Focus on improving this area to increase acquisition readiness.';
}

function getFixTimeframe(questionId: string): string {
  const timeframes: { [key: string]: string } = {
    'fin-1': '12-24 months',
    'fin-2': '6-12 months',
    'fin-3': '6-12 months',
    'fin-4': '1-3 months',
    'fin-5': '6-18 months',
    'rev-1': '6-12 months',
    'rev-2': '6-12 months',
    'rev-3': '6-12 months',
    'rev-4': '3-6 months',
    'found-1': '6-12 months',
    'found-2': '3-6 months',
    'found-3': '3-6 months',
    'found-4': '6-12 months',
    'ops-1': '1-3 months',
    'ops-2': '3-6 months',
    'ops-3': '1-3 months',
    'ops-4': '1-2 months',
    'legal-1': '1-2 months',
    'legal-2': '2-4 months',
    'legal-3': '1-2 months',
    'legal-4': '2-6 months',
    'growth-1': '6-12 months',
    'growth-2': '3-6 months',
    'growth-3': '3-6 months',
    'growth-4': '1-2 months',
  };
  return timeframes[questionId] || '3-6 months';
}
