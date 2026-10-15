import React from 'react';
import { AlertTriangle, AlertOctagon, ListChecks, FileDown, Settings2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { TruncatedText } from '@/components/MetricCell';
import { isValidNumber, formatValue } from '@/lib/helpers';
import { Campaign } from '@/lib/types';

interface BudgetBleedAlertProps {
  bleedThreshold: number;
  setBleedThreshold: (value: number) => void;
  wastedSpend: number;
  wastedPercentage: number;
  underperformingCount: number;
  zeroConversionCount: number;
  zeroConversionSpend: number;
  underperformingCampaigns: Campaign[];
  zeroConversionCampaigns: Campaign[];
  onExportBleedReport: () => void;
}

export const BudgetBleedAlert: React.FC<BudgetBleedAlertProps> = ({
  bleedThreshold,
  setBleedThreshold,
  wastedSpend,
  wastedPercentage,
  underperformingCount,
  zeroConversionCount,
  zeroConversionSpend,
  underperformingCampaigns,
  zeroConversionCampaigns,
  onExportBleedReport
}) => {
  return (
    <div className="bg-gradient-to-r from-rose-50 to-orange-50 dark:from-rose-950/40 dark:to-orange-950/30 border border-rose-200 dark:border-rose-800/50 rounded-2xl p-6 shadow-lg">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="flex-1 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-900/50 border border-rose-200 dark:border-rose-800">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-rose-800 dark:text-rose-300 flex items-center gap-2">Budget Bleed Alert</h3>
              <p className="text-xs text-rose-700 dark:text-rose-400 mt-1">
                <span className="font-bold">{formatValue(wastedSpend, 'currency')}</span> ({formatValue(wastedPercentage, 'percentage', 1)}) is being wasted on {underperformingCount} underperforming campaign(s) below {formatValue(bleedThreshold, 'roas')} ROAS.
                {zeroConversionCount > 0 && (
                  <span className="block mt-1">
                    <span className="font-bold">{formatValue(zeroConversionSpend, 'currency')}</span> is being spent on {zeroConversionCount} campaign(s) with zero conversions.
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {underperformingCount > 0 && (
              <div className="bg-white/80 dark:bg-slate-900/60 border border-rose-200 dark:border-rose-800/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <ListChecks className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <p className="text-xs font-bold text-rose-800 dark:text-rose-300">Underperforming Campaigns (ROAS &lt; {formatValue(bleedThreshold, 'roas')})</p>
                </div>
                <div className="space-y-2">
                  {underperformingCampaigns.map(camp => (
                    <div key={camp.id} className="flex items-center justify-between bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-800/30 rounded-lg px-3 py-2">
                      <TruncatedText text={camp.name} maxWidth="max-w-[180px]" className="text-rose-800 dark:text-rose-300" />
                      <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400">
                        {formatValue(camp.spend, 'currency')} | {formatValue(camp.roas, 'roas')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {zeroConversionCount > 0 && (
              <div className="bg-white/80 dark:bg-slate-900/60 border border-amber-200 dark:border-amber-800/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertOctagon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-300">Zero Conversion Campaigns</p>
                </div>
                <div className="space-y-2">
                  {zeroConversionCampaigns.map(camp => (
                    <div key={camp.id} className="flex items-center justify-between bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-800/30 rounded-lg px-3 py-2">
                      <TruncatedText text={camp.name} maxWidth="max-w-[180px]" className="text-amber-800 dark:text-amber-300" />
                      <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                        {formatValue(camp.spend, 'currency')} | {formatValue(camp.purchases, 'number', 0)} results
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:w-64">
          <div className="bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Settings2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <p className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">ROAS Threshold</p>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <input
                type="range"
                min={1.0}
                max={1.3}
                step={0.05}
                value={bleedThreshold}
                onChange={(e) => setBleedThreshold(parseFloat(e.target.value))}
                className="flex-1 accent-rose-600 cursor-pointer"
              />
              <div className="flex items-center gap-1 bg-rose-100 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-lg px-2 py-1">
                <Input
                  type="number"
                  min={1.0}
                  max={1.3}
                  step={0.05}
                  value={bleedThreshold}
                  onChange={(e) => setBleedThreshold(Math.max(1.0, Math.min(1.3, parseFloat(e.target.value) || 1.3)))}
                  className="w-12 text-center text-xs font-bold bg-transparent border-none text-rose-700 dark:text-rose-300 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                />
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400">x</span>
              </div>
            </div>
            <p className="text-[9px] text-slate-500 dark:text-slate-500">Campaigns below this ROAS are flagged as bleeding</p>
          </div>

          <Button onClick={onExportBleedReport} className="bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold shadow-lg">
            <FileDown className="w-4 h-4 mr-2" /> Export Bleed Report
          </Button>
        </div>
      </div>
    </div>
  );
};
