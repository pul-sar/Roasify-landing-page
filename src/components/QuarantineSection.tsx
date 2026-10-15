import React from 'react';
import { Campaign, AdCreative } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShieldAlert, Check, Layers } from 'lucide-react';

interface QuarantineSectionProps {
  quarantinedCampaigns?: Campaign[];
  quarantinedAds?: AdCreative[];
  includedIds?: number[];
  includedAdIds?: number[];
  onToggleInclude: (campaignId: number) => void;
  onToggleIncludeAd?: (adId: number) => void;
  onUpdateCampaignMetric?: (campaignId: number, field: keyof Campaign, value: number) => void;
  onUpdateAdMetric?: (adId: number, field: keyof AdCreative, value: number) => void;
}

export const QuarantineSection: React.FC<QuarantineSectionProps> = ({
  quarantinedCampaigns = [],
  quarantinedAds = [],
  includedIds = [],
  includedAdIds = [],
  onToggleInclude,
  onToggleIncludeAd,
  onUpdateCampaignMetric,
  onUpdateAdMetric,
}) => {
  const safeCampaigns = Array.isArray(quarantinedCampaigns) ? quarantinedCampaigns : [];
  const safeAds = Array.isArray(quarantinedAds) ? quarantinedAds : [];
  const safeIncludedIds = Array.isArray(includedIds) ? includedIds : [];
  const safeIncludedAdIds = Array.isArray(includedAdIds) ? includedAdIds : [];

  if (safeCampaigns.length === 0 && safeAds.length === 0) {
    return null;
  }

  const renderCampInput = (camp: Campaign, field: keyof Campaign, step = '0.01') => {
    if (!camp) return null;
    const rawVal = camp[field];
    const val = typeof rawVal === 'number' ? rawVal : 0;
    const isNegative = typeof rawVal === 'number' && rawVal < 0;

    return (
      <Input
        type="number"
        step={step}
        value={val}
        onChange={(e) => onUpdateCampaignMetric?.(camp.id, field, parseFloat(e.target.value) || 0)}
        className={`min-w-[120px] w-36 h-9 text-xs text-right font-mono font-bold bg-white dark:bg-slate-950 border ${
          isNegative
            ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-bold'
            : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
        } focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded px-2 ml-auto`}
      />
    );
  };

  const renderAdInput = (ad: AdCreative, field: keyof AdCreative, step = '0.01') => {
    if (!ad) return null;
    const rawVal = ad[field];
    const val = typeof rawVal === 'number' ? rawVal : 0;
    const isNegative = typeof rawVal === 'number' && rawVal < 0;

    return (
      <Input
        type="number"
        step={step}
        value={val}
        onChange={(e) => onUpdateAdMetric?.(ad.id, field, parseFloat(e.target.value) || 0)}
        className={`min-w-[120px] w-36 h-9 text-xs text-right font-mono font-bold bg-white dark:bg-slate-950 border ${
          isNegative
            ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-bold'
            : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
        } focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded px-2 ml-auto`}
      />
    );
  };

  return (
    <div className="space-y-8">
      {/* 1. CAMPAIGNS IN QUARANTINE TABLE */}
      {safeCampaigns.length > 0 && (
        <Card className="border-amber-500/30 bg-amber-50/20 dark:bg-amber-950/10 shadow-sm rounded-2xl">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center justify-between text-amber-700 dark:text-amber-400">
              <span className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500" /> 
                Quarantined Campaigns ({safeCampaigns.length})
              </span>
              <Badge variant="outline" className="text-xs bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700">
                Campaign Metric Correction & Inspection
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="overflow-x-auto rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-medium bg-slate-50 dark:bg-slate-950">
                    <th className="py-3 px-4 min-w-[200px]">Campaign Name</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Spend ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Revenue ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Purchases</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">ROAS</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CPA ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">AOV ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CTR (%)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CVR (%)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Outbound CTR</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Outbound CPC</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CPC ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CPM ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Frequency</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Impressions</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Clicks</th>
                    <th className="py-3 px-4 font-bold min-w-[260px]">Quarantine Reason</th>
                    <th className="py-3 px-4 text-center sticky right-0 bg-slate-50 dark:bg-slate-950 shadow-l min-w-[140px]">Campaign Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {safeCampaigns.map((camp) => {
                    if (!camp) return null;
                    const isIncluded = safeIncludedIds.includes(camp.id);
                    return (
                      <tr key={`camp-${camp.id}`} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">{camp.name}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'spend')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'revenue')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'purchases', '1')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'roas')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'cpa')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'aov')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'ctr')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'cvr')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'outboundCtr')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'outboundCpc')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'cpc')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'cpm')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'frequency')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'impressions', '1')}</td>
                        <td className="py-3 px-3 text-right">{renderCampInput(camp, 'clicks', '1')}</td>
                        <td className="py-3 px-4 font-bold text-amber-600 dark:text-amber-400 whitespace-normal">
                          {camp.quarantineReason || (camp as any).reason || 'Data Anomaly Detected'}
                        </td>
                        <td className="py-3 px-4 text-center sticky right-0 bg-white dark:bg-slate-900 shadow-l">
                          <Button
                            size="sm"
                            variant={isIncluded ? "default" : "outline"}
                            onClick={() => onToggleInclude?.(camp.id)}
                            className={`h-8 text-xs gap-1 font-bold ${
                              isIncluded 
                                ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                                : 'border-amber-300 dark:border-amber-700 hover:bg-amber-100 dark:hover:bg-amber-950 text-amber-700 dark:text-amber-300'
                            }`}
                          >
                            {isIncluded ? <><Check className="w-3.5 h-3.5" /> Campaign Included</> : <>Include Campaign</>}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 2. ADS IN QUARANTINE TABLE */}
      {safeAds.length > 0 && (
        <Card className="border-orange-500/30 bg-orange-50/20 dark:bg-orange-950/10 shadow-sm rounded-2xl">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center justify-between text-orange-700 dark:text-orange-400">
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-orange-500" /> 
                Quarantined Ad Creatives ({safeAds.length})
              </span>
              <Badge variant="outline" className="text-xs bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-300 border-orange-300 dark:border-orange-700">
                Creative Inspection & Metrics
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="overflow-x-auto rounded-xl border border-orange-200 dark:border-orange-900/50 bg-white dark:bg-slate-900">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-medium bg-slate-50 dark:bg-slate-950">
                    <th className="py-3 px-4 min-w-[180px]">Ad Name</th>
                    <th className="py-3 px-4 min-w-[180px]">Campaign Name</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Spend ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Impressions</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Clicks</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Results</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">ROAS</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CTR (%)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CPC ($)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Outbound CTR</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Outbound CPC</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">CVR (%)</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Hook Rate</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Hold Rate</th>
                    <th className="py-3 px-3 text-right min-w-[130px]">Frequency</th>
                    <th className="py-3 px-4 font-bold min-w-[240px]">Quarantine Reason</th>
                    <th className="py-3 px-4 text-center sticky right-0 bg-slate-50 dark:bg-slate-950 shadow-l min-w-[140px]">Creative Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {safeAds.map((ad) => {
                    if (!ad) return null;
                    const isAdIncluded = safeIncludedAdIds.includes(ad.id);
                    return (
                      <tr key={`ad-${ad.id}`} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">{ad.adName}</td>
                        <td className="py-3 px-4 text-slate-500">{ad.campaignName}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'spend')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'impressions', '1')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'clicks', '1')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'results', '1')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'roas')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'ctr')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'cpc')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'outboundCtr')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'outboundCpc')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'cvr')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'hookRate')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'holdRate')}</td>
                        <td className="py-3 px-3 text-right">{renderAdInput(ad, 'frequency')}</td>
                        <td className="py-3 px-4 font-bold text-orange-600 dark:text-orange-400 whitespace-normal">
                          {(ad as any).quarantineReason || 'Parent Campaign In Quarantined Status'}
                        </td>
                        <td className="py-3 px-4 text-center sticky right-0 bg-white dark:bg-slate-900 shadow-l">
                          <Button
                            size="sm"
                            variant={isAdIncluded ? "default" : "outline"}
                            onClick={() => onToggleIncludeAd?.(ad.id)}
                            className={`h-8 text-xs gap-1 font-bold ${
                              isAdIncluded 
                                ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                                : 'border-orange-300 dark:border-orange-700 hover:bg-orange-100 dark:hover:bg-orange-950 text-orange-700 dark:text-orange-300'
                            }`}
                          >
                            {isAdIncluded ? <><Check className="w-3.5 h-3.5" /> Creative Included</> : <>Include Creative</>}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
