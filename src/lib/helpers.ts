import { Campaign, AuditMetrics, MetricValue } from '@/lib/types';

export const precise = {
  add: (a: number, b: number): number => Math.round((a + b) * 100) / 100,
  subtract: (a: number, b: number): number => Math.round((a - b) * 100) / 100,
  multiply: (a: number, b: number): number => Math.round((a * b) * 100) / 100,
  divide: (a: number, b: number): number => {
    if (b === 0) return 0;
    return Math.round((a / b) * 100) / 100;
  },
  round: (value: number, decimals: number = 2): number => {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
  }
};

export const isValidNumber = (value: any): value is number => {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
};

export const formatValue = (value: MetricValue, type: 'currency' | 'percentage' | 'roas' | 'number', decimals: number = 2): string => {
  if (!isValidNumber(value)) return 'N/A';
  
  switch (type) {
    case 'currency':
      return value < 0 ? `-$${Math.abs(value).toFixed(decimals)}` : `$${value.toFixed(decimals)}`;
    case 'percentage':
      return `${value.toFixed(decimals)}%`;
    case 'roas':
      return `${value.toFixed(decimals)}x`;
    case 'number':
      return value.toFixed(decimals);
    default:
      return String(value);
  }
};

export const calculateAuditMetrics = (campaigns: Campaign[], cogsPerUnit: string, bleedThreshold: number): AuditMetrics => {
  const safeCampaigns = Array.isArray(campaigns) ? campaigns.filter(c => c !== null && c !== undefined) : [];
  
  const totalSpend = safeCampaigns.reduce((a, b) => isValidNumber(b?.spend) ? precise.add(a, b.spend) : a, 0);
  const totalConvValue = safeCampaigns.reduce((a, b) => isValidNumber(b?.revenue) ? precise.add(a, b.revenue) : a, 0);
  const totalResults = safeCampaigns.reduce((a, b) => isValidNumber(b?.purchases) ? precise.add(a, b.purchases) : a, 0);
  const totalImpressions = safeCampaigns.reduce((a, b) => isValidNumber(b?.impressions) ? precise.add(a, b.impressions) : a, 0);
  const totalClicks = safeCampaigns.reduce((a, b) => isValidNumber(b?.clicks) ? precise.add(a, b.clicks) : a, 0);
  
  const blendedRoas = totalSpend > 0 ? precise.divide(totalConvValue, totalSpend) : 0;
  const avgCpm = totalImpressions > 0 ? precise.divide(precise.multiply(totalSpend, 1000), totalImpressions) : 0;
  const avgCtr = totalImpressions > 0 ? precise.divide(precise.multiply(totalClicks, 100), totalImpressions) : 0;
  const avgCpa = totalResults > 0 ? precise.divide(totalSpend, totalResults) : 0;
  const avgCpc = totalClicks > 0 ? precise.divide(totalSpend, totalClicks) : 0;
  
  const globalCogsValue = parseFloat(cogsPerUnit);
  const totalCogs = safeCampaigns.reduce((a, b) => {
    const cogs = (b as any)?.hasCsvCogs && isValidNumber((b as any)?.totalCogs) 
      ? (b as any).totalCogs 
      : (!isNaN(globalCogsValue) && globalCogsValue > 0 && isValidNumber(b?.purchases) ? precise.multiply(b.purchases, globalCogsValue) : 0);
    return precise.add(a, cogs);
  }, 0);
  
  const totalNetProfit = precise.subtract(precise.subtract(totalConvValue, totalSpend), totalCogs);
  const blendedNetProfitMargin = totalConvValue > 0 ? precise.divide(precise.multiply(totalNetProfit, 100), totalConvValue) : 0;
  const blendedAcos = totalConvValue > 0 ? precise.divide(precise.multiply(totalSpend, 100), totalConvValue) : 0;
  
  const validAovs = safeCampaigns.filter(c => c && isValidNumber(c.aov)).map(c => c.aov as number);
  const avgAov = validAovs.length > 0 ? precise.divide(validAovs.reduce((a, b) => precise.add(a, b), 0), validAovs.length) : 0;
  
  const validCvrs = safeCampaigns.filter(c => c && isValidNumber(c.cvr)).map(c => c.cvr as number);
  const avgCvr = validCvrs.length > 0 ? precise.divide(validCvrs.reduce((a, b) => precise.add(a, b), 0), validCvrs.length) : 0;
  
  const trueNetRoi = totalSpend > 0 ? precise.divide(precise.multiply(totalNetProfit, 100), totalSpend) : 0;
  
  const underperformingCampaigns = safeCampaigns.filter(c => c && isValidNumber(c.roas) && c.roas < bleedThreshold);
  const wastedSpend = underperformingCampaigns.reduce((a, b) => isValidNumber(b?.spend) ? precise.add(a, b.spend) : a, 0);
  const wastedPercentage = totalSpend > 0 ? precise.divide(precise.multiply(wastedSpend, 100), totalSpend) : 0;
  
  const zeroConversionCampaigns = safeCampaigns.filter(c => c && (!isValidNumber(c.purchases) || c.purchases === 0));
  const zeroConversionSpend = zeroConversionCampaigns.reduce((a, b) => isValidNumber(b?.spend) ? precise.add(a, b.spend) : a, 0);
  
  const validHookRates = safeCampaigns.filter(c => c && isValidNumber(c.hookRate)).map(c => c.hookRate as number);
  const avgHookRate = validHookRates.length > 0 ? precise.divide(validHookRates.reduce((a, b) => precise.add(a, b), 0), validHookRates.length) : 0;
  
  const validHoldRates = safeCampaigns.filter(c => c && isValidNumber(c.holdRate)).map(c => c.holdRate as number);
  const avgHoldRate = validHoldRates.length > 0 ? precise.divide(validHoldRates.reduce((a, b) => precise.add(a, b), 0), validHoldRates.length) : 0;
  
  const creativeFatigueIndex = safeCampaigns.length > 0 
    ? precise.divide(safeCampaigns.reduce((a, b) => {
        if (!b) return a;
        const freqScore = isValidNumber(b.frequency) ? Math.min(1, Math.max(0, precise.divide(precise.subtract(b.frequency, 1), 4))) : 0.5;
        const ctrScore = isValidNumber(b.ctr) ? Math.min(1, Math.max(0, precise.divide(precise.subtract(2, b.ctr), 2))) : 0.5;
        return precise.add(a, precise.multiply(precise.add(precise.multiply(freqScore, 0.6), precise.multiply(ctrScore, 0.4)), 100));
      }, 0), safeCampaigns.length)
    : 0;
  
  const profitPerOrder = totalResults > 0 ? precise.divide(totalNetProfit, totalResults) : 0;

  return {
    totalSpend,
    totalConvValue,
    totalResults,
    totalImpressions,
    totalClicks,
    blendedRoas,
    avgCpm,
    avgCtr,
    avgCpa,
    avgCpc,
    totalNetProfit,
    blendedNetProfitMargin,
    blendedAcos,
    avgAov,
    avgCvr,
    trueNetRoi,
    wastedSpend,
    wastedPercentage,
    underperformingCount: underperformingCampaigns.length,
    underperformingCampaigns,
    zeroConversionCount: zeroConversionCampaigns.length,
    zeroConversionCampaigns,
    zeroConversionSpend,
    totalCogs,
    profitPerOrder,
    creativeFatigueIndex,
    avgHookRate,
    avgHoldRate,
  };
};
