import { Campaign } from '@/lib/types';
import { isValidNumber } from '@/lib/helpers';

export const isCampaignQuarantined = (campaign: Campaign): boolean => {
  // 1. Comprehensive check for negative values across all campaign/creative metrics
  for (const key in campaign) {
    const val = campaign[key];
    if (typeof val === 'number' && val < 0) {
      return true;
    }
  }

  const spend = Number(campaign.spend) || 0;
  const impressions = Number(campaign.impressions) || 0;
  const clicks = Number(campaign.clicks) || 0;
  const revenue = Number(campaign.revenue) || 0;

  // 2. Data corruption (NaN, undefined, missing critical numbers)
  if (
    !isValidNumber(campaign.spend) ||
    !isValidNumber(campaign.impressions) ||
    !isValidNumber(campaign.clicks) ||
    !isValidNumber(campaign.revenue)
  ) {
    return true;
  }

  // 3. Specific high spend rule: Spend > 1000 with Revenue == 0
  if (spend > 1000 && revenue === 0) {
    return true;
  }

  // 4. Technical tracking glitches (Spend > 0, but Impressions === 0 or Clicks === 0)
  if (spend > 0 && (impressions === 0 || clicks === 0)) {
    return true;
  }

  return false;
};
