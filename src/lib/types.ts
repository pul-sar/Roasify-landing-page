export type MetricValue = number | 'N/A';
export type ActionVerdict = 'SCALE' | 'OPTIMIZE' | 'KILL' | 'INSUFFICIENT_DATA';

export interface Campaign {
  id: number;
  name: string;
  deliveryStatus: string;
  spend: MetricValue;
  revenue: MetricValue;
  purchases: MetricValue;
  roas: MetricValue;
  ctr: MetricValue;
  cpc: MetricValue;
  cpm: MetricValue;
  cpa: MetricValue;
  aov: MetricValue;
  cvr: MetricValue;
  impressions: MetricValue;
  clicks: MetricValue;
  frequency: MetricValue;
  hookRate: MetricValue;
  holdRate: MetricValue;
  netProfit: number;
  cogsPerUnit?: MetricValue;
  totalCogs?: number;
  hasCsvCogs?: boolean;
  verdict: ActionVerdict;
  scalingBoost: number;
  projectedProfit: number;
  isQuarantined?: boolean;
  quarantineReason?: string;
}

export interface AdCreative {
  id: number;
  campaignId: number;
  campaignName: string;
  adName: string;
  spend: MetricValue;
  impressions: MetricValue;
  clicks: MetricValue;
  results: MetricValue;
  roas: MetricValue;
  ctr: MetricValue;
  cpc: MetricValue;
  cpm: MetricValue;
  cpa: MetricValue;
  cvr: MetricValue;
  hookRate: MetricValue;
  holdRate: MetricValue;
  frequency: MetricValue;
  isFatigued: boolean;
  outboundCtr?: MetricValue;
  outboundCpc?: MetricValue;
  videoRetention25?: MetricValue;
  videoRetention50?: MetricValue;
  videoRetention75?: MetricValue;
  isQuarantined?: boolean;
}

export interface Client {
  id: number;
  name: string;
  workspace: string;
  campaigns?: number;
  spend?: number;
}

export interface AuditMetrics {
  totalSpend: number;
  totalConvValue: number;
  totalResults: number;
  totalImpressions: number;
  totalClicks: number;
  blendedRoas: number;
  avgCpm: number;
  avgCtr: number;
  avgCpa: number;
  avgCpc: number;
  totalNetProfit: number;
  blendedNetProfitMargin: number;
  blendedAcos: number;
  avgAov: number;
  avgCvr: number;
  trueNetRoi: number;
  wastedSpend: number;
  wastedPercentage: number;
  underperformingCount: number;
  underperformingCampaigns: Campaign[];
  zeroConversionCount: number;
  zeroConversionCampaigns: Campaign[];
  zeroConversionSpend: number;
  totalCogs: number;
  profitPerOrder: number;
  creativeFatigueIndex: number;
  avgHookRate: number;
  avgHoldRate: number;
}

export interface AuditData {
  validRows: Campaign[];
  quarantinedCampaigns: Campaign[];
  ads: AdCreative[];
  missingColumns: string[];
  metrics: AuditMetrics;
  }
