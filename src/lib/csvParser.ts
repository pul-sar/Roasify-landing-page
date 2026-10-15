import { Campaign, AdCreative, AuditData } from '@/lib/types';

export const isCampaignQuarantined = (campaign: Campaign): boolean => {
  if (!campaign) return false;

  // Check for negative value anomalies (excluding net profit fields)
  const hasInvalidNegative = Object.entries(campaign).some(([key, value]) => {
    const lowerKey = key.toLowerCase();
    if (
      lowerKey.includes('netprofit') ||
      lowerKey.includes('projectedprofit') ||
      lowerKey.includes('net_profit') ||
      lowerKey.includes('projected_profit')
    ) {
      return false;
    }
    return typeof value === 'number' && value < 0;
  });

  if (hasInvalidNegative) {
    campaign.quarantineReason = 'Negative Data Anomaly Detected';
    return true;
  }

  const spend = typeof campaign.spend === 'number' ? campaign.spend : 0;
  const revenue = typeof campaign.revenue === 'number' ? campaign.revenue : 0;
  const impressions = typeof campaign.impressions === 'number' ? campaign.impressions : 0;
  const clicks = typeof campaign.clicks === 'number' ? campaign.clicks : 0;

  // Condition: Spend >= $1000 with $0 Revenue
  if (spend >= 1000 && revenue === 0) {
    campaign.quarantineReason = 'High Wasted Spend (≥$1000) With Zero Revenue';
    return true;
  }

  // Condition: Spend > 0 without impressions or clicks
  if (spend > 0 && (impressions === 0 || clicks === 0)) {
    campaign.quarantineReason = 'Spend Detected Without Impressions/Clicks';
    return true;
  }

  return false;
};

export const isAdQuarantined = (ad: AdCreative): boolean => {
  if (!ad) return false;

  const hasInvalidNegative = Object.entries(ad).some(([key, value]) => {
    const lowerKey = key.toLowerCase();
    return typeof value === 'number' && value < 0;
  });

  if (hasInvalidNegative) {
    ad.quarantineReason = 'Negative Data Anomaly Detected';
    return true;
  }

  const spend = typeof ad.spend === 'number' ? ad.spend : 0;
  const impressions = typeof ad.impressions === 'number' ? ad.impressions : 0;
  const clicks = typeof ad.clicks === 'number' ? ad.clicks : 0;

  if (spend > 500 && impressions === 0) {
    ad.quarantineReason = 'High Spend Without Impressions';
    return true;
  }

  if (spend > 0 && (impressions === 0 || clicks === 0)) {
    ad.quarantineReason = 'Spend Detected Without Impressions/Clicks';
    return true;
  }

  return false;
};

export const parseCSVData = (csvText: string): Omit<AuditData, 'metrics'> => {
  if (!csvText || typeof csvText !== 'string') {
    return { validRows: [], quarantinedCampaigns: [], ads: [], missingColumns: [] };
  }

  const lines = csvText.split(/\r\n|\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) {
    return { validRows: [], quarantinedCampaigns: [], ads: [], missingColumns: [] };
  }

  const parseRow = (row: string): string[] => {
    const result: string[] = [];
    let insideQuotes = false;
    let entry = '';
    
    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      if (char === '"') {
        if (insideQuotes && row[i + 1] === '"') {
          entry += '"';
          i++;
        } else {
          insideQuotes = !insideQuotes;
        }
      } else if (char === ',' && !insideQuotes) {
        result.push(entry.trim());
        entry = '';
      } else {
        entry += char;
      }
    }
    result.push(entry.trim());
    return result;
  };

  const headers = parseRow(lines[0]).map(h => h.replace(/^["']|["']$/g, '').toLowerCase().trim());
  
  const findHeaderIndex = (possibleNames: string[]): number => {
    return headers.findIndex(h => possibleNames.some(name => h.includes(name.toLowerCase())));
  };

  const nameIdx = findHeaderIndex(['campaign name', 'campaign', 'name']);
  const spendIdx = findHeaderIndex(['amount spent', 'spend', 'cost']);
  const revIdx = findHeaderIndex(['revenue', 'purchased value', 'conversion value', 'value']);
  const purchasesIdx = findHeaderIndex(['purchases', 'results', 'conversions', 'orders']);
  const roasIdx = findHeaderIndex(['roas', 'return on ad spend']);
  const cpaIdx = findHeaderIndex(['cost per result', 'cpa', 'cost per purchase', 'cpc']);
  const aovIdx = findHeaderIndex(['aov', 'average order value']);
  const ctrIdx = findHeaderIndex(['ctr', 'click-through rate']);
  const impressionsIdx = findHeaderIndex(['impressions']);
  const clicksIdx = findHeaderIndex(['link clicks', 'clicks']);
  const netProfitIdx = findHeaderIndex(['net profit', 'profit']);
  const cogsIdx = findHeaderIndex(['cogs', 'cost of goods']);

  // Optional columns tracking
  const missingColumns: string[] = [];
  if (aovIdx === -1) missingColumns.push('AOV');
  if (ctrIdx === -1) missingColumns.push('CTR');
  if (netProfitIdx === -1) missingColumns.push('Net Profit');

  const validRows: Campaign[] = [];
  const quarantinedCampaigns: Campaign[] = [];
  const ads: AdCreative[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = parseRow(lines[i]);
    if (cols.length < 2) continue;

    const getVal = (idx: number, isString = false): any => {
      if (idx === -1 || idx >= cols.length) return isString ? '' : 0;
      let val = cols[idx].replace(/^["']|["']$/g, '').trim();
      if (isString) return val;
      val = val.replace(/[$€£]/g, '').replace(/,/g, '');
      const num = parseFloat(val);
      return isNaN(num) ? 0 : num;
    };

    const campaignName = getVal(nameIdx !== -1 ? nameIdx : 0, true) || `Campaign ${i}`;
    const spend = getVal(spendIdx);
    const revenue = getVal(revIdx);
    const purchases = getVal(purchasesIdx);
    
    let roas = getVal(roasIdx);
    if (roas === 0 && spend > 0 && revenue > 0) {
      roas = parseFloat((revenue / spend).toFixed(2));
    }

    const cpa = getVal(cpaIdx);
    const aov = getVal(aovIdx);
    const ctr = getVal(ctrIdx);
    const impressions = getVal(impressionsIdx);
    const clicks = getVal(clicksIdx);
    const netProfit = getVal(netProfitIdx);
    const cogsPerUnit = getVal(cogsIdx);

    const campaign: Campaign = {
      id: i,
      name: campaignName,
      spend,
      revenue,
      purchases,
      roas,
      cpa: cpa > 0 ? cpa : (purchases > 0 ? spend / purchases : 0),
      aov: aov > 0 ? aov : (purchases > 0 ? revenue / purchases : 0),
      ctr,
      impressions,
      clicks,
      netProfit: netProfit !== 0 ? netProfit : revenue - spend,
      cogsPerUnit,
      scalingBoost: 0,
      verdict: 'INSUFFICIENT_DATA'
    };

    if (isCampaignQuarantined(campaign)) {
      quarantinedCampaigns.push(campaign);
    } else {
      validRows.push(campaign);
    }

    // Generate basic ad creative row for testing matrix
    const ad: AdCreative = {
      id: i,
      adName: `Ad - ${campaignName}`,
      campaignName,
      spend,
      impressions: impressions > 0 ? impressions : 1000,
      clicks: clicks > 0 ? clicks : 50,
      results: purchases,
      roas,
      ctr: ctr > 0 ? ctr : 1.5,
      cpc: clicks > 0 ? spend / clicks : 1.0,
      outboundCtr: 1.2,
      outboundCpc: 1.5,
      cvr: clicks > 0 ? (purchases / clicks) * 100 : 2.0,
      hookRate: 35.0,
      holdRate: 15.0,
      videoRetention25: 50.0,
      videoRetention50: 30.0,
      videoRetention75: 20.0,
      frequency: 1.8,
      isFatigued: false,
      isQuarantined: false
    };

    if (isAdQuarantined(ad)) {
      ad.isQuarantined = true;
      ads.push(ad);
    } else {
      ads.push(ad);
    }
  }

  return {
    validRows,
    quarantinedCampaigns,
    ads,
    missingColumns
  };
};
