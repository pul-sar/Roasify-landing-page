import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import {
  BarChart3, Trash2, Zap, Sparkles, Sliders,
  AlertTriangle, Layers, Download, FileText,
  Sun, Moon, AlertOctagon, X, Rocket, ChevronDown, Users,
  Plus, ListChecks, FileDown, Info, PlayCircle, Package, ShieldAlert, Printer, Building, Calendar, Wand2,
  CircleDollarSign, Target, Search, ArrowUpDown, ArrowUp, ArrowDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { parseCSVData } from '@/lib/csvParser';
import { precise, isValidNumber, calculateAuditMetrics, formatValue } from '@/lib/helpers';
import { MetricCell, TruncatedText } from '@/components/MetricCell';
import { ClientSelector } from '@/components/ClientSelector';
import { BudgetBleedAlert } from '@/components/BudgetBleedAlert';
import { QuarantineSection } from '@/components/QuarantineSection';
import { Campaign, AdCreative, ActionVerdict, Client, AuditData, MetricValue } from '@/lib/types';
import { SAMPLE_CLIENTS, SAMPLE_DATA_MAP, DEFAULT_SAMPLE_CSV } from '@/lib/sampleData';
import { toast } from 'sonner';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

type Theme = 'light' | 'dark';
type SortDirection = 'asc' | 'desc' | null;

interface SortConfig<T> {
  key: keyof T | 'cogs' | 'netProfit' | 'profitPerOrder' | 'projectedProfit' | 'status';
  direction: SortDirection;
}

const getDefaultAuditPeriod = () => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.toLocaleString('en-US', { month: 'short' });
  const lastDay = new Date(currentYear, now.getMonth() + 1, 0).getDate();
  return `${currentMonth} 1 - ${currentMonth} ${lastDay}, ${currentYear}`;
};

const getAdjustedNetProfit = (camp: Campaign, cogsPerUnit: string): MetricValue => {
  if (!camp) return 'N/A';
  const globalCogsValue = parseFloat(cogsPerUnit);
  const campaignCogs = isValidNumber(camp.cogsPerUnit)
    ? camp.cogsPerUnit
    : (!isNaN(globalCogsValue) && globalCogsValue > 0 ? globalCogsValue : 0);
  const purchases = isValidNumber(camp.purchases) ? camp.purchases : 0;
  const totalCogs = precise.multiply(purchases, campaignCogs);
  return isValidNumber(camp.netProfit) ? precise.subtract(camp.netProfit, totalCogs) : 'N/A';
};

const getCampaignProfitPerOrder = (camp: Campaign, cogsPerUnit: string): MetricValue => {
  if (!camp) return 'N/A';
  const adjustedNetProfit = getAdjustedNetProfit(camp, cogsPerUnit);
  if (!isValidNumber(adjustedNetProfit) || !isValidNumber(camp.purchases) || camp.purchases <= 0) {
    return 'N/A';
  }
  return precise.divide(adjustedNetProfit, camp.purchases);
};

const getCampaignCogs = (camp: Campaign, cogsPerUnit: string): number => {
  if (!camp) return 0;
  const globalCogsValue = parseFloat(cogsPerUnit);
  const campaignCogs = isValidNumber(camp.cogsPerUnit)
    ? camp.cogsPerUnit
    : (!isNaN(globalCogsValue) && globalCogsValue > 0 ? globalCogsValue : 0);
  const purchases = isValidNumber(camp.purchases) ? camp.purchases : 0;
  return precise.multiply(purchases, campaignCogs);
};

const isCampaignQuarantined = (campaign: Campaign): boolean => {
  if (!campaign) return false;
  const hasInvalidNegative = Object.entries(campaign).some(([key, value]) => {
    const lowerKey = key.toLowerCase();
    if (lowerKey.includes('netprofit') || lowerKey.includes('projectedprofit') || lowerKey.includes('net_profit') || lowerKey.includes('projected_profit')) {
      return false;
    }
    return typeof value === 'number' && value < 0;
  });

  if (hasInvalidNegative) {
    return true;
  }

  const spend = isValidNumber(campaign.spend) ? campaign.spend : 0;
  const revenue = isValidNumber(campaign.revenue) ? campaign.revenue : 0;
  const impressions = isValidNumber(campaign.impressions) ? campaign.impressions : 0;
  const clicks = isValidNumber(campaign.clicks) ? campaign.clicks : 0;

  if (spend >= 1000 && revenue === 0) {
    return true;
  }

  if (spend > 0 && (impressions === 0 || clicks === 0)) {
    return true;
  }

  return false;
};

// Legal Pages Components
const Privacy = () => (
  <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif', lineHeight: '1.6', color: '#1a1a1a' }}>
    <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>Privacy Policy</h1>
    <p style={{ color: '#666', fontSize: '14px' }}>Last updated: October 2026</p>
    
    <h2>1. Information We Process</h2>
    <p>
      ROASify ("we", "our", or "us") provides ad performance analysis tools for media buyers. Our platform operates using a manual text payload copy-and-paste method. Users manually copy raw ad performance data from their Facebook/Meta Ads Manager and paste it into ROASify for analysis. We do not require direct API access or credentials to your advertising accounts.
    </p>

    <h2>2. Data Protection</h2>
    <p>
      Data processed through ROASify is strictly used to render analysis results. We do not sell, share, or monetize your advertising metrics.
    </p>

    <h2>3. Contact Us</h2>
    <p>
      If you have questions regarding this Privacy Policy, contact us at: <strong>support@roasify.com</strong>
    </p>
  </div>
);

const Terms = () => (
  <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif', lineHeight: '1.6', color: '#1a1a1a' }}>
    <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>Terms of Service</h1>
    <p style={{ color: '#666', fontSize: '14px' }}>Last updated: October 2026</p>
    
    <h2>1. Acceptance of Terms</h2>
    <p>
      By accessing or using ROASify at roasify.com, you agree to be bound by these Terms of Service.
    </p>

    <h2>2. Pricing & Subscriptions</h2>
    <p>
      ROASify offers subscription plans ($99/month or $79/month billed annually) with a <strong>7-Day Free Trial</strong> (no credit card required). Billing and payment processing are handled securely by our Merchant of Record, Lemon Squeezy.
    </p>

    <h2>3. Contact</h2>
    <p>
      For any inquiries, contact us at: <strong>support@roasify.com</strong>
    </p>
  </div>
);

const Refund = () => (
  <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif', lineHeight: '1.6', color: '#1a1a1a' }}>
    <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>Refund & Cancellation Policy</h1>
    <p style={{ color: '#666', fontSize: '14px' }}>Last updated: October 2026</p>
    
    <h2>1. 7-Day Free Trial</h2>
    <p>
      We offer a 7-day free trial with no credit card required, allowing users to test ROASify before committing to a paid plan.
    </p>

    <h2>2. Refund Eligibility</h2>
    <p>
      Refund requests are reviewed within <strong>14 days</strong> of purchase under the following conditions:
    </p>
    <ul>
      <li><strong>Technical Issues:</strong> Unresolved technical bugs or software issues that prevent you from using the application.</li>
      <li><strong>Billing Errors:</strong> Incorrect or duplicate charges.</li>
    </ul>

    <h2>3. Non-Refundable Circumstances</h2>
    <p>
      Refunds are generally not granted for change of mind after active platform use beyond the trial period, or failure to cancel prior to renewal.
    </p>

    <h2>4. How to Cancel or Request a Refund</h2>
    <p>
      You can cancel your subscription anytime in your account settings. For refund requests, contact us at: <strong>support@roasify.com</strong>
    </p>
  </div>
);

const ThemeToggle: React.FC<{ theme: Theme; onToggle: () => void }> = ({ theme, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-amber-400" />
      ) : (
        <Moon className="w-4 h-4 text-slate-600" />
      )}
    </button>
  );
};

const getVerdictBadge = (verdict: ActionVerdict) => {
  switch (verdict) {
    case 'SCALE':
      return <Badge className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-950"><Rocket className="w-3 h-3 mr-1" /> SCALE</Badge>;
    case 'OPTIMIZE':
      return <Badge className="bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-950"><Sliders className="w-3 h-3 mr-1" /> OPTIMIZE</Badge>;
    case 'KILL':
      return <Badge className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-950"><X className="w-3 h-3 mr-1" /> KILL</Badge>;
    default:
      return <Badge className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"><AlertOctagon className="w-3 h-3 mr-1" /> INSUFFICIENT DATA</Badge>;
  }
};

const getAdFatigueBadge = (ad: AdCreative) => {
  if (!ad) return null;
  if (ad.isFatigued) {
    return <Badge className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-950"><AlertTriangle className="w-3 h-3 mr-1" /> FATIGUED</Badge>;
  }
  if (isValidNumber(ad.roas) && ad.roas >= 2.0) {
    return <Badge className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-950">WINNER</Badge>;
  }
  return <Badge className="bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-950">UNDERPERFORMING</Badge>;
};

function MainDashboard() {
  const [cogsPerUnit, setCogsPerUnit] = React.useState('');
  const [targetRoas, setTargetRoas] = React.useState('3.0');
  const [targetCpa, setTargetCpa] = React.useState('25.0');
  const [theme, setTheme] = useState<Theme>('dark');
  const [csvInput, setCsvInput] = useState(DEFAULT_SAMPLE_CSV);
  const [bleedThreshold, setBleedThreshold] = useState(1.3);
  const [includedQuarantinedIds, setIncludedQuarantinedIds] = useState<number[]>([]);
  const [includedQuarantinedAdIds, setIncludedQuarantinedAdIds] = useState<number[]>([]);

  // Filtering & Sorting State
  const [campaignSearch, setCampaignSearch] = useState('');
  const [campaignVerdictFilter, setCampaignVerdictFilter] = useState<string>('ALL');
  const [campaignSort, setCampaignSort] = useState<SortConfig<Campaign>>({ key: 'spend', direction: 'desc' });

  const [adSearch, setAdSearch] = useState('');
  const [adStatusFilter, setAdStatusFilter] = useState<string>('ALL');
  const [adSort, setAdSort] = useState<SortConfig<AdCreative>>({ key: 'spend', direction: 'desc' });

  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfModalContent, setPdfModalContent] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [agencyName, setAgencyName] = useState('ROASify Media Group');
  const [auditPeriod, setAuditPeriod] = useState(getDefaultAuditPeriod());
  const [strategicNotes, setStrategicNotes] = useState(
    'Overall account performance is strong with a blended ROAS of 3.5x. ' +
    'We recommend scaling the "US - DTO - Broad Buyers" campaign by 20% next week. ' +
    'Creative fatigue is becoming an issue on the "UK - LAL 1%" campaign; ' +
    'please prepare 3 new video variations for testing by Friday. ' +
    'The "FR - Retargeting" campaign is a clear winner and should be duplicated into a new CBO structure.'
  );

  const [rawAuditData, setRawAuditData] = useState<Omit<AuditData, 'metrics'> | null>(() => {
    try {
      return parseCSVData(DEFAULT_SAMPLE_CSV);
    } catch (e) {
      return { validRows: [], quarantinedCampaigns: [], ads: [], missingColumns: [] };
    }
  });

  const [clients, setClients] = useState<Client[]>(() => SAMPLE_CLIENTS.map(c => ({ ...c })));
  const [selectedClient, setSelectedClient] = useState<Client | null>(() => ({ ...SAMPLE_CLIENTS[0] }));

  const auditData: AuditData = useMemo(() => {
    if (!rawAuditData) {
      return {
        validRows: [],
        quarantinedCampaigns: [],
        ads: [],
        missingColumns: [],
        metrics: calculateAuditMetrics([], cogsPerUnit, bleedThreshold)
      };
    }

    const safeQuarantined = Array.isArray(rawAuditData.quarantinedCampaigns) ? rawAuditData.quarantinedCampaigns : [];
    const safeValidRows = Array.isArray(rawAuditData.validRows) ? rawAuditData.validRows : [];
    const safeAds = Array.isArray(rawAuditData.ads) ? rawAuditData.ads : [];

    const includedQuarantined = safeQuarantined.filter(c => c && includedQuarantinedIds.includes(c.id));
    const remainingQuarantined = safeQuarantined.filter(c => c && !includedQuarantinedIds.includes(c.id));
    const campaignsToUse = [...safeValidRows, ...includedQuarantined];

    const adsToUse = safeAds.filter(ad => {
      if (!ad) return false;
      if (!ad.isQuarantined) return true;
      return includedQuarantinedAdIds.includes(ad.id);
    });

    const tRoas = parseFloat(targetRoas) || 3.0;
    const tCpa = parseFloat(targetCpa) || 25.0;

    const updatedCampaigns = campaignsToUse.map(camp => {
      if (!camp) return camp;
      const adjustedNetProfit = getAdjustedNetProfit(camp, cogsPerUnit);
      let dynamicVerdict: ActionVerdict = 'INSUFFICIENT_DATA';

      const campRoas = isValidNumber(camp.roas) ? camp.roas : 0;
      const campCpa = isValidNumber(camp.cpa) ? camp.cpa : Infinity;

      if (isValidNumber(camp.roas) && isValidNumber(adjustedNetProfit)) {
        if (adjustedNetProfit < 0 || campRoas < bleedThreshold) {
          dynamicVerdict = 'KILL';
        } else if (campRoas >= tRoas && campCpa <= tCpa && adjustedNetProfit > 0) {
          dynamicVerdict = 'SCALE';
        } else {
          dynamicVerdict = 'OPTIMIZE';
        }
      }

      return { ...camp, verdict: dynamicVerdict };
    });

    return {
      ...rawAuditData,
      validRows: updatedCampaigns,
      quarantinedCampaigns: remainingQuarantined,
      ads: adsToUse,
      missingColumns: rawAuditData.missingColumns || [],
      metrics: calculateAuditMetrics(updatedCampaigns, cogsPerUnit, bleedThreshold)
    };
  }, [rawAuditData, cogsPerUnit, bleedThreshold, includedQuarantinedIds, includedQuarantinedAdIds, targetRoas, targetCpa]);

  // Filtering & Sorting Logic for Campaigns Table
  const filteredAndSortedCampaigns = useMemo(() => {
    let list = (auditData.validRows || []).filter(camp => {
      if (!camp) return false;
      const matchesSearch = camp.name.toLowerCase().includes(campaignSearch.toLowerCase());
      const matchesVerdict = campaignVerdictFilter === 'ALL' || camp.verdict === campaignVerdictFilter;
      return matchesSearch && matchesVerdict;
    });

    if (!campaignSort.key || !campaignSort.direction) return list;

    return [...list].sort((a, b) => {
      let valA: any = 0;
      let valB: any = 0;

      switch (campaignSort.key) {
        case 'cogs':
          valA = getCampaignCogs(a, cogsPerUnit);
          valB = getCampaignCogs(b, cogsPerUnit);
          break;
        case 'netProfit':
          valA = getAdjustedNetProfit(a, cogsPerUnit);
          valB = getAdjustedNetProfit(b, cogsPerUnit);
          break;
        case 'profitPerOrder':
          valA = getCampaignProfitPerOrder(a, cogsPerUnit);
          valB = getCampaignProfitPerOrder(b, cogsPerUnit);
          break;
        case 'projectedProfit':
          const npA = getAdjustedNetProfit(a, cogsPerUnit);
          const npB = getAdjustedNetProfit(b, cogsPerUnit);
          valA = isValidNumber(npA) ? precise.multiply(npA, (100 + (a.scalingBoost || 0)) / 100) : -Infinity;
          valB = isValidNumber(npB) ? precise.multiply(npB, (100 + (b.scalingBoost || 0)) / 100) : -Infinity;
          break;
        default:
          valA = a[campaignSort.key as keyof Campaign];
          valB = b[campaignSort.key as keyof Campaign];
      }

      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA === 'N/A' || valA === undefined || valA === null) valA = -Infinity;
      if (valB === 'N/A' || valB === undefined || valB === null) valB = -Infinity;

      if (valA < valB) return campaignSort.direction === 'asc' ? -1 : 1;
      if (valA > valB) return campaignSort.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [auditData.validRows, campaignSearch, campaignVerdictFilter, campaignSort, cogsPerUnit]);

  // Filtering & Sorting Logic for Ad Creatives Table
  const filteredAndSortedAds = useMemo(() => {
    let list = (auditData.ads || []).filter(ad => {
      if (!ad) return false;
      const matchesSearch = ad.adName.toLowerCase().includes(adSearch.toLowerCase()) ||
                            ad.campaignName.toLowerCase().includes(adSearch.toLowerCase());

      let status = 'UNDERPERFORMING';
      if (ad.isFatigued) status = 'FATIGUED';
      else if (isValidNumber(ad.roas) && ad.roas >= 2.0) status = 'WINNER';

      const matchesStatus = adStatusFilter === 'ALL' || status === adStatusFilter;
      return matchesSearch && matchesStatus;
    });

    if (!adSort.key || !adSort.direction) return list;

    return [...list].sort((a, b) => {
      let valA: any = a[adSort.key as keyof AdCreative];
      let valB: any = b[adSort.key as keyof AdCreative];

      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA === 'N/A' || valA === undefined || valA === null) valA = -Infinity;
      if (valB === 'N/A' || valB === undefined || valB === null) valB = -Infinity;

      if (valA < valB) return adSort.direction === 'asc' ? -1 : 1;
      if (valA > valB) return adSort.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [auditData.ads, adSearch, adStatusFilter, adSort]);

  const handleSortCampaign = (key: SortConfig<Campaign>['key']) => {
    setCampaignSort(prev => {
      if (prev.key === key) {
        if (prev.direction === 'asc') return { key, direction: 'desc' };
        if (prev.direction === 'desc') return { key, direction: null };
        return { key, direction: 'asc' };
      }
      return { key, direction: 'desc' };
    });
  };

  const handleSortAd = (key: SortConfig<AdCreative>['key']) => {
    setAdSort(prev => {
      if (prev.key === key) {
        if (prev.direction === 'asc') return { key, direction: 'desc' };
        if (prev.direction === 'desc') return { key, direction: null };
        return { key, direction: 'asc' };
      }
      return { key, direction: 'desc' };
    });
  };

  const isAnalyzed = rawAuditData !== null;
  const totals = auditData.metrics;

  const numericTargetRoas = parseFloat(targetRoas) || 0;
  const numericTargetCpa = parseFloat(targetCpa) || 0;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const handleAddClient = useCallback((name: string, workspace: string) => {
    const newClient: Client = { id: Date.now(), name, workspace, campaigns: 0, spend: 0 };
    setClients(prev => [...prev, newClient]);
    setSelectedClient(newClient);
    setRawAuditData(null);
    setCsvInput('');
    toast.success(`Client "${name}" added.`);
  }, []);

  const handleDeleteClient = useCallback((clientId: number) => {
    setClients(prev => {
      const remainingClients = prev.filter(c => c.id !== clientId);
      setSelectedClient(currentSelected => {
        if (currentSelected?.id === clientId) {
          const nextClient = remainingClients.length > 0 ? remainingClients[0] : null;
          if (nextClient) {
            const data = SAMPLE_DATA_MAP[nextClient.id] || '';
            setCsvInput(data);
            try {
              setRawAuditData(data ? parseCSVData(data) : null);
            } catch (e) {
              setRawAuditData(null);
            }
          } else {
            setCsvInput('');
            setRawAuditData(null);
          }
          return nextClient;
        }
        return currentSelected;
      });
      return remainingClients;
    });
    toast.success('Client workspace deleted.');
  }, []);

  const handleClientSelect = useCallback((client: Client) => {
    setSelectedClient(client);
    const data = SAMPLE_DATA_MAP[client.id] || '';
    setCsvInput(data);
    try {
      setRawAuditData(data ? parseCSVData(data) : null);
    } catch (e) {
      setRawAuditData(null);
    }
    setIncludedQuarantinedIds([]);
    setIncludedQuarantinedAdIds([]);
  }, []);

  const processData = useCallback((text: string) => {
    if (!text || !text.trim()) {
      toast.error('Please provide valid CSV data.');
      return;
    }
    try {
      const parsed = parseCSVData(text);
      if (!parsed) {
        toast.error('Failed to parse data.');
        return;
      }

      setRawAuditData({
        validRows: parsed.validRows || [],
        quarantinedCampaigns: parsed.quarantinedCampaigns || [],
        ads: parsed.ads || [],
        missingColumns: parsed.missingColumns || []
      });
      setIncludedQuarantinedIds([]);
      setIncludedQuarantinedAdIds([]);
      toast.success('Audit analysis completed successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Error processing CSV data structure.');
    }
  }, []);

  const handleAnalyzeData = useCallback(() => {
    processData(csvInput);
  }, [csvInput, processData]);

  const handleLoadSampleData = useCallback(() => {
    if (!selectedClient) return;
    const sampleData = SAMPLE_DATA_MAP[selectedClient.id] || DEFAULT_SAMPLE_CSV;
    setCsvInput(sampleData);
    processData(sampleData);
    toast.success(`Loaded sample data for ${selectedClient.name}.`);
  }, [processData, selectedClient]);

  const handleClear = () => {
    setCsvInput('');
    setRawAuditData(null);
    setCogsPerUnit('');
    setIncludedQuarantinedIds([]);
    setIncludedQuarantinedAdIds([]);
  };

  const handleToggleQuarantine = useCallback((campaignId: number) => {
    setIncludedQuarantinedIds(prev =>
      prev.includes(campaignId)
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    );
  }, []);

  const handleToggleQuarantineAd = useCallback((adId: number) => {
    setIncludedQuarantinedAdIds(prev =>
      prev.includes(adId)
        ? prev.filter(id => id !== adId)
        : [...prev, adId]
    );
  }, []);

  const handleScalingBoostChange = useCallback((campaignId: number, boost: number) => {
    setRawAuditData(prev => {
      if (!prev) return prev;
      const updateCampaign = (camp: Campaign) => {
        if (!camp || camp.id !== campaignId) return camp;
        return { ...camp, scalingBoost: boost };
      };
      return {
        ...prev,
        validRows: (prev.validRows || []).map(updateCampaign),
        quarantinedCampaigns: (prev.quarantinedCampaigns || []).map(updateCampaign)
      };
    });
  }, []);

  const handleExportCSV = useCallback(() => {
    if (!auditData || !auditData.validRows || auditData.validRows.length === 0) {
      toast.error('No data available to export.');
      return;
    }

    const metadataLines = [
      `# ROASify Audit Report`,
      `# Client: ${selectedClient?.name || 'Default'}, Workspace: ${selectedClient?.workspace || ''}`,
      `# Target ROAS: ${numericTargetRoas.toFixed(2)}x, Target CPA: $${numericTargetCpa.toFixed(2)}`,
      `# Generated Date: ${new Date().toLocaleString()}`,
      `#`
    ];

    const headers = [
      'Campaign Name', 
      'Spend', 
      'Revenue', 
      'Purchases', 
      'ROAS', 
      'COGS', 
      'Net Profit', 
      'Profit per Order', 
      'CPA',       
      'AOV',       
      'CTR',       
      'Verdict', 
      'Scaling Boost', 
      'Projected Profit'
    ];

    const rows = auditData.validRows.map(camp => {
      const adjustedNetProfit = getAdjustedNetProfit(camp, cogsPerUnit);
      const ppo = getCampaignProfitPerOrder(camp, cogsPerUnit);
      const totalCogs = getCampaignCogs(camp, cogsPerUnit);
      const boostFactor = precise.divide(precise.add(100, camp.scalingBoost ?? 0), 100);
      const projectedProfit = isValidNumber(adjustedNetProfit) ? precise.multiply(adjustedNetProfit, boostFactor) : 'N/A';
      
      return [
        camp.name,
        formatValue(camp.spend, 'currency'),
        formatValue(camp.revenue, 'currency'),
        formatValue(camp.purchases, 'number', 0),
        formatValue(camp.roas, 'roas'),
        formatValue(totalCogs, 'currency'),
        formatValue(adjustedNetProfit, 'currency'),
        formatValue(ppo, 'currency'),
        formatValue(camp.cpa, 'currency'),     
        formatValue(camp.aov, 'currency'),     
        formatValue(camp.ctr, 'percentage'),   
        camp.verdict,
        `${camp.scalingBoost ?? 0}%`,
        formatValue(projectedProfit, 'currency')
      ];
    });

    const csvString = [
      ...metadataLines,
      headers.join(','),
      ...rows.map(row => row.map(val => `"${String(val ?? '').replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `roasify-${selectedClient?.name.replace(/\s+/g, '-').toLowerCase() || 'default'}-report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success('CSV exported successfully with Target metadata.');
  }, [auditData, selectedClient, cogsPerUnit, numericTargetRoas, numericTargetCpa]);

  const generatePdfHtml = useCallback(() => {
    if (!auditData || !auditData.validRows || auditData.validRows.length === 0) return '';

    const m = auditData.metrics || {};
    const kpiRows = [
      { label: 'Blended ROAS', value: `${formatValue(m.blendedRoas, 'roas')} (Target: ${numericTargetRoas.toFixed(1)}x)` },
      { label: 'Blended CPA', value: `${formatValue(m.avgCpa, 'currency')} (Target: $${numericTargetCpa.toFixed(2)})` },
      { label: 'True Net ROI', value: formatValue(m.trueNetRoi, 'percentage', 1) },
      { label: 'Avg CPC', value: formatValue(m.avgCpc, 'currency') },
      { label: 'Total Orders', value: formatValue(m.totalResults, 'number', 0) },
      { label: 'Avg CPM', value: formatValue(m.avgCpm, 'currency') },
      { label: 'Avg CTR', value: formatValue(m.avgCtr, 'percentage') },
      { label: 'Avg AOV', value: formatValue(m.avgAov, 'currency') },
      { label: 'Avg CVR', value: formatValue(m.avgCvr, 'percentage') },
      { label: 'Net Profit', value: formatValue(m.totalNetProfit, 'currency') },
      { label: 'Profit per Order', value: formatValue(m.profitPerOrder, 'currency') },
      { label: 'Net Margin', value: formatValue(m.blendedNetProfitMargin, 'percentage', 1) },
      { label: 'ACOS', value: formatValue(m.blendedAcos, 'percentage', 1) },
      { label: 'Avg Hook Rate', value: formatValue(m.avgHookRate, 'percentage', 1) },
      { label: 'Fatigue Index', value: `${formatValue(m.creativeFatigueIndex, 'number', 0)}/100` },
    ];

    const kpiHtml = kpiRows.map(k => `<div class="kpi-card"><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div></div>`).join('');

    const campaignTableRows = (auditData.validRows || []).map(camp => {
      const adjustedNetProfit = getAdjustedNetProfit(camp, cogsPerUnit);
      const ppo = getCampaignProfitPerOrder(camp, cogsPerUnit);
      const totalCogs = getCampaignCogs(camp, cogsPerUnit);
      return `<tr><td>${camp.name}</td><td>${formatValue(camp.spend, 'currency')}</td><td>${formatValue(camp.revenue, 'currency')}</td><td>${formatValue(camp.roas, 'roas')}</td><td>${formatValue(totalCogs, 'currency')}</td><td>${formatValue(camp.ctr, 'percentage')}</td><td>${formatValue(camp.cpa, 'currency')}</td><td>${formatValue(camp.aov, 'currency')}</td><td>${formatValue(adjustedNetProfit, 'currency')}</td><td>${formatValue(ppo, 'currency')}</td><td><span class="verdict-badge ${camp.verdict.toLowerCase()}">${camp.verdict}</span></td></tr>`;
    }).join('');

    const adTableRows = (auditData.ads || []).map(ad => {
      let statusBadge = '';
      if (ad.isFatigued) {
        statusBadge = '<span class="verdict-badge kill">FATIGUED</span>';
      } else if (isValidNumber(ad.roas) && ad.roas >= 2.0) {
        statusBadge = '<span class="verdict-badge scale">WINNER</span>';
      } else {
        statusBadge = '<span class="verdict-badge optimize">UNDERPERFORMING</span>';
      }
      return `<tr><td>${ad.adName}</td><td>${formatValue(ad.spend, 'currency')}</td><td>${formatValue(ad.impressions, 'number', 0)}</td><td>${formatValue(ad.clicks, 'number', 0)}</td><td>${formatValue(ad.results, 'number', 0)}</td><td>${formatValue(ad.roas, 'roas')}</td><td>${formatValue(ad.ctr, 'percentage')}</td><td>${formatValue(ad.cpc, 'currency')}</td><td>${formatValue(ad.outboundCtr, 'percentage')}</td><td>${formatValue(ad.outboundCpc, 'currency')}</td><td>${formatValue(ad.cvr, 'percentage')}</td><td>${formatValue(ad.hookRate, 'percentage')}</td><td>${formatValue(ad.holdRate, 'percentage')}</td><td>${formatValue(ad.videoRetention25, 'percentage')}</td><td>${formatValue(ad.videoRetention50, 'percentage')}</td><td>${formatValue(ad.videoRetention75, 'percentage')}</td><td>${formatValue(ad.frequency, 'number')}</td><td>${statusBadge}</td></tr>`;
    }).join('');

    const bleedRows = (m.underperformingCampaigns || []).map(camp => `<tr><td>${camp.name}</td><td>${formatValue(camp.spend, 'currency')}</td><td>${formatValue(camp.roas, 'roas')}</td><td>${formatValue(camp.netProfit, 'currency')}</td></tr>`).join('');
    const zeroConvRows = (m.zeroConversionCampaigns || []).map(camp => `<tr><td>${camp.name}</td><td>${formatValue(camp.spend, 'currency')}</td><td>${formatValue(camp.purchases, 'number', 0)}</td></tr>`).join('');

    return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>ROASify Audit Report - ${selectedClient?.name || 'Default'}</title><style>
      @page { size: A4; margin: 12mm; }
      body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1e293b;line-height:1.5;margin:0;padding:40px;background:#f8fafc;}
      .container{max-width:900px;margin:0 auto;background:white;padding:40px;border-radius:16px;box-shadow:0 10px 25px -5px rgba(0,0,0,0.05);}
      .header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #e2e8f0;padding-bottom:20px;margin-bottom:30px;}
      .header h1{font-size:24px;margin:0;color:#4f46e5;font-weight:800;}
      .header p{margin:5px 0 0;color:#64748b;font-size:14px;}
      .meta-section{display:grid;grid-template-columns:1fr 1fr 1fr;gap:15px;margin-bottom:30px;}
      .meta-card{background:#f1f5f9;padding:12px;border-radius:8px;}
      .meta-label{font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;margin-bottom:4px;}
      .meta-value{font-size:13px;font-weight:600;color:#1e293b;}
      h2{font-size:18px;color:#1e293b;margin-top:30px;margin-bottom:15px;border-left:4px solid #4f46e5;padding-left:10px;}
      .kpi-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:30px;}
      .kpi-card{background:#f8fafc;border:1px solid #e2e8f0;padding:12px;border-radius:8px;}
      .kpi-label{font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;}
      .kpi-value{font-size:16px;font-weight:800;color:#4f46e5;margin-top:4px;}
      table{width:100%;border-collapse:collapse;margin-bottom:30px;font-size:12px;}
      th{text-align:left;padding:10px;background:#f1f5f9;color:#475569;font-weight:700;text-transform:uppercase;font-size:11px;border-bottom:2px solid #e2e8f0;}
      td{padding:10px;border-bottom:1px solid #e2e8f0;color:#334155;}
      .verdict-badge{padding:4px 8px;border-radius:12px;font-size:10px;font-weight:700;text-transform:uppercase;}
      .verdict-badge.scale{background:#dcfce7;color:#15803d;}
      .verdict-badge.optimize{background:#fef9c3;color:#a16207;}
      .verdict-badge.kill{background:#fee2e2;color:#b91c1c;}
      .verdict-badge.insufficient_data{background:#f1f5f9;color:#475569;}
      .notes-section{background:#f8fafc;border:1px solid #e2e8f0;padding:20px;border-radius:8px;margin-bottom:20px;}
      .notes-section p{margin:0;font-size:13px;color:#334155;white-space:pre-wrap;}
      .footer{margin-top:40px;text-align:center;font-size:12px;color:#94a3b8;border-top:1px solid #e2e8f0;padding-top:20px;}
      @media print{ body{background:white;padding:0;} .container{box-shadow:none;padding:0;max-width:100%;width:100%;} }
    </style></head><body><div class="container"><div class="header"><div><h1>ROASify Audit Report</h1><p>Generated on ${new Date().toLocaleDateString()}</p></div><div style="text-align:right;"><p style="font-weight:700;color:#1e293b;margin:0;">${selectedClient?.name || 'Default Client'}</p><p style="margin:0;">${selectedClient?.workspace || ''}</p></div></div><div class="meta-section"><div class="meta-card"><div class="meta-label">Agency / Auditor</div><div class="meta-value">${agencyName}</div></div><div class="meta-card"><div class="meta-label">Audit Period</div><div class="meta-value">${auditPeriod}</div></div><div class="meta-card"><div class="meta-label">Account Targets</div><div class="meta-value">ROAS: ${numericTargetRoas.toFixed(1)}x | CPA: $${numericTargetCpa.toFixed(2)}</div></div></div><h2>Key Performance Indicators</h2><div class="kpi-grid">${kpiHtml}</div><h2>Campaign Performance Matrix</h2><table><thead><tr><th>Campaign</th><th>Spend</th><th>Revenue</th><th>ROAS</th><th>COGS</th><th>CTR</th><th>CPA</th><th>AOV</th><th>Net Profit</th><th>Profit/Order</th><th>Verdict</th></tr></thead><tbody>${campaignTableRows}</tbody></table><h2>Ad Creative & Fatigue Analysis</h2><table><thead><tr><th>Ad Name</th><th>Spend</th><th>Impr.</th><th>Clicks</th><th>Res.</th><th>ROAS</th><th>CTR</th><th>CPC</th><th>Out. CTR</th><th>Out. CPC</th><th>CVR</th><th>Hook</th><th>Hold</th><th>Vid. Ret. 25%</th><th>Vid. Ret. 50%</th><th>Vid. Ret. 75%</th><th>Freq.</th><th>Status</th></tr></thead><tbody>${adTableRows}</tbody></table>${(m.underperformingCount || 0) > 0 || (m.zeroConversionCount || 0) > 0 ? `<h2>Budget Bleed Report</h2>${(m.underperformingCount || 0) > 0 ? `<h3 style="font-size:14px;color:#b91c1c;margin-bottom:10px;">Underperforming Campaigns (ROAS &lt; ${bleedThreshold.toFixed(2)}x)</h3><table><thead><tr><th>Campaign</th><th>Spend</th><th>ROAS</th><th>Net Profit</th></tr></thead><tbody>${bleedRows}</tbody></table>` : ''}${(m.zeroConversionCount || 0) > 0 ? `<h3 style="font-size:14px;color:#b91c1c;margin-bottom:10px;margin-top:20px;">Zero Conversion Campaigns</h3><table><thead><tr><th>Campaign</th><th>Spend</th><th>Results</th></tr></thead><tbody>${zeroConvRows}</tbody></table>` : ''}` : ''}<h2>Strategic Notes & Recommendations</h2><div class="notes-section"><p>${strategicNotes}</p></div><div class="footer"><p>Report generated by ROASify &copy; ${new Date().getFullYear()}</p></div></div></body></html>`;
  }, [auditData, selectedClient, agencyName, auditPeriod, strategicNotes, cogsPerUnit, bleedThreshold, numericTargetRoas, numericTargetCpa]);

  const handleOpenPdfPreview = useCallback(() => {
    const html = generatePdfHtml();
    if (!html) {
      toast.error('No data available to generate report.');
      return;
    }
    setPdfModalContent(html);
    setIsPdfModalOpen(true);
  }, [generatePdfHtml]);

  const handlePrintPdf = useCallback(() => {
    if (iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.focus();
        iframeRef.current.contentWindow.print();
      } catch (e) {
        toast.error("Printing is blocked by the browser sandbox.");
      }
    }
  }, []);

  const handleExportBleedReport = useCallback(() => {
    if (!auditData || !auditData.validRows || auditData.validRows.length === 0) {
      toast.error('No data available to export.');
      return;
    }

    const m = auditData.metrics || {};
    const underperforming = m.underperformingCampaigns || [];
    const zeroConversion = m.zeroConversionCampaigns || [];

    const reportContent = `<html><head><title>Budget Bleed Report - ${selectedClient?.name || 'Default'}</title><style>body{font-family:Arial,sans-serif;padding:20px;}h1{color:#e11d48;}h2{color:#4f46e5;margin-top:20px;}table{width:100%;border-collapse:collapse;margin-top:10px;}th,td{padding:8px;text-align:left;border-bottom:1px solid #ddd;}th{background:#f3f4f6;}.summary{background:#fef2f2;padding:15px;border-radius:8px;margin:20px 0;}.metric{font-weight:bold;color:#e11d48;}</style></head><body><h1>Budget Bleed Report</h1><p><strong>Client:</strong> ${selectedClient?.name || 'Default'}</p><p><strong>Target ROAS:</strong> ${numericTargetRoas.toFixed(2)}x | <strong>Target CPA:</strong> $${numericTargetCpa.toFixed(2)}</p><p><strong>Generated:</strong> ${new Date().toLocaleString()}</p><p><strong>ROAS Threshold:</strong> ${bleedThreshold.toFixed(2)}x</p><div class="summary"><h2>Summary</h2><p>Total Wasted Spend: <span class="metric">$${(m.wastedSpend || 0).toFixed(2)}</span></p><p>Wasted Percentage: <span class="metric">${(m.wastedPercentage || 0).toFixed(1)}%</span></p><p>Underperforming Campaigns: <span class="metric">${m.underperformingCount || 0}</span></p><p>Zero Conversion Campaigns: <span class="metric">${m.zeroConversionCount || 0}</span></p><p>Zero Conversion Spend: <span class="metric">$${(m.zeroConversionSpend || 0).toFixed(2)}</span></p></div><h2>Underperforming Campaigns (ROAS &lt; ${bleedThreshold.toFixed(2)}x)</h2><table><tr><th>Campaign Name</th><th>Spend</th><th>ROAS</th><th>Net Profit</th></tr>${underperforming.map(camp => `<tr><td>${camp.name}</td><td>$${isValidNumber(camp.spend) ? camp.spend.toFixed(2) : 'N/A'}</td><td>${isValidNumber(camp.roas) ? camp.roas.toFixed(2) + 'x' : 'N/A'}</td><td>$${camp.netProfit}</td></tr>`).join('')}</table><h2>Zero Conversion Campaigns</h2><table><tr><th>Campaign Name</th><th>Spend</th><th>Results</th></tr>${zeroConversion.map(camp => `<tr><td>${camp.name}</td><td>$${isValidNumber(camp.spend) ? camp.spend.toFixed(2) : 'N/A'}</td><td>${isValidNumber(camp.purchases) ? camp.purchases : 'N/A'}</td></tr>`).join('')}</table><h2>Recommendations</h2><ul><li>Immediately pause all campaigns with ROAS below ${bleedThreshold.toFixed(2)}x to stop budget bleed</li><li>Reallocate $${(m.wastedSpend || 0).toFixed(2)} to top-performing campaigns</li><li>Investigate zero-conversion campaigns for tracking or funnel issues</li><li>Review creative fatigue and refresh ad sets for underperforming campaigns</li></ul></body></html>`;

    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `budget-bleed-report-${selectedClient?.name.replace(/\s+/g, '-').toLowerCase() || 'default'}.html`;
    link.click();
    URL.revokeObjectURL(url);
  }, [auditData, selectedClient, bleedThreshold, numericTargetRoas, numericTargetCpa]);

  const renderSortIcon = (currentKey: string, activeConfig: SortConfig<any>) => {
    if (activeConfig.key !== currentKey || !activeConfig.direction) {
      return <ArrowUpDown className="w-3 h-3 inline ml-1 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200" />;
    }
    return activeConfig.direction === 'asc' ? (
      <ArrowUp className="w-3 h-3 inline ml-1 text-indigo-600 dark:text-indigo-400 font-bold" />
    ) : (
      <ArrowDown className="w-3 h-3 inline ml-1 text-indigo-600 dark:text-indigo-400 font-bold" />
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-4 md:p-8 font-sans transition-colors duration-300">
      <header className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center pb-6 mb-6 border-b border-slate-200 dark:border-slate-800 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30">
            <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight">ROASify</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Advanced Meta Ads Audit & Profit Intelligence Suite for Media Buyers.</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ClientSelector
            clients={clients}
            selectedClient={selectedClient}
            onSelect={handleClientSelect}
            onAddClient={handleAddClient}
            onDeleteClient={handleDeleteClient}
          />

          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5">
            <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Target ROAS</p>
              <Input
                type="number"
                min={0}
                step={0.1}
                placeholder="3.0"
                value={targetRoas}
                onChange={(e) => setTargetRoas(e.target.value)}
                className="w-16 h-6 px-1 text-xs font-bold bg-transparent border-none text-slate-800 dark:text-slate-200 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5">
            <Target className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <div>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Target CPA ($)</p>
              <Input
                type="number"
                min={0}
                step={1}
                placeholder="25.0"
                value={targetCpa}
                onChange={(e) => setTargetCpa(e.target.value)}
                className="w-16 h-6 px-1 text-xs font-bold bg-transparent border-none text-slate-800 dark:text-slate-200 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5">
            <Package className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <div>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">COGS / Unit</p>
              <Input
                type="number"
                min={0}
                step={0.01}
                placeholder="Enter COGS"
                value={cogsPerUnit}
                onChange={(e) => setCogsPerUnit(e.target.value)}
                className="w-24 h-6 px-1 text-xs font-bold bg-transparent border-none text-slate-800 dark:text-slate-200 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleOpenPdfPreview} className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl">
            <FileText className="w-4 h-4 mr-1" /> Live PDF Preview
          </Button>

          <Button variant="outline" size="sm" onClick={handleExportCSV} className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl">
            <Download className="w-4 h-4 mr-1" /> Export CSV
          </Button>

          <Button variant="outline" size="sm" onClick={handleClear} className="bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/50 hover:bg-rose-200 dark:hover:bg-rose-900/50 hover:text-rose-800 dark:hover:text-rose-200 rounded-xl">
            <Trash2 className="w-4 h-4 mr-1" /> Clear Data
          </Button>

          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-8">
        {isAnalyzed && auditData && auditData.missingColumns && auditData.missingColumns.length > 0 && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-2xl p-4 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/50 border border-amber-200 dark:border-amber-800">
              <Info className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                Notice: The following optional columns were not found: {auditData.missingColumns.join(', ')}
              </p>
              <p className="text-[10px] text-amber-700 dark:text-amber-400 mt-1">
                Dependent metrics are marked as N/A. Core calculations (Spend, Revenue, ROAS, Net Profit) remain fully operational.
              </p>
            </div>
          </div>
        )}

        {isAnalyzed && totals && (totals.wastedSpend > 0 || totals.zeroConversionCount > 0) && (
          <BudgetBleedAlert
            bleedThreshold={bleedThreshold}
            setBleedThreshold={setBleedThreshold}
            wastedSpend={totals.wastedSpend || 0}
            wastedPercentage={totals.wastedPercentage || 0}
            underperformingCount={totals.underperformingCount || 0}
            zeroConversionCount={totals.zeroConversionCount || 0}
            zeroConversionSpend={totals.zeroConversionSpend || 0}
            underperformingCampaigns={totals.underperformingCampaigns || []}
            zeroConversionCampaigns={totals.zeroConversionCampaigns || []}
            onExportBleedReport={handleExportBleedReport}
          />
        )}

        <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 shadow-lg rounded-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Data Ingestion & Smart Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2 block">Import Campaign Data</Label>

                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <Button onClick={handleLoadSampleData} className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl text-xs font-bold shadow-lg transition-all">
                    <PlayCircle className="w-4 h-4 mr-2" /> Load Sample Data
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="csv" className="text-xs font-semibold text-slate-600 dark:text-slate-300">Paste Raw CSV Data</Label>
                  <Textarea
                    id="csv"
                    rows={5}
                    value={csvInput}
                    onChange={(e) => setCsvInput(e.target.value)}
                    placeholder="Paste raw CSV data copied directly from Facebook Ads Manager here..."
                    className="bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-xl focus-visible:ring-indigo-500 font-mono text-xs placeholder:text-slate-400 dark:placeholder:text-slate-600"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={handleAnalyzeData} className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl text-xs font-bold shadow-lg transition-all">
                <Zap className="w-4 h-4 mr-2" /> Process & Perform Deep Audit
              </Button>
            </div>
          </CardContent>
        </Card>

        {isAnalyzed && auditData && totals && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Blended ROAS</p>
                    <span className="text-[10px] font-semibold text-slate-400">Target: {numericTargetRoas.toFixed(1)}x</span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <p className={cn("text-xl font-black", (totals.blendedRoas || 0) >= numericTargetRoas ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400")}>
                      {(totals.blendedRoas || 0).toFixed(2)}x
                    </p>
                    <Badge variant="outline" className={cn("text-[9px] px-1 py-0", (totals.blendedRoas || 0) >= numericTargetRoas ? "border-emerald-500 text-emerald-600" : "border-amber-500 text-amber-600")}>
                      {(totals.blendedRoas || 0) >= numericTargetRoas ? "On Target" : "Below Target"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Blended CPA</p>
                    <span className="text-[10px] font-semibold text-slate-400">Target: ${numericTargetCpa.toFixed(2)}</span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <p className={cn("text-xl font-black", (totals.avgCpa || 0) <= numericTargetCpa ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
                      ${(totals.avgCpa || 0).toFixed(2)}
                    </p>
                    <Badge variant="outline" className={cn("text-[9px] px-1 py-0", (totals.avgCpa || 0) <= numericTargetCpa ? "border-emerald-500 text-emerald-600" : "border-rose-500 text-rose-600")}>
                      {(totals.avgCpa || 0) <= numericTargetCpa ? "Good CPA" : "High CPA"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">True Net ROI</p>
                  <p className={cn('text-xl font-black mt-1', (totals.trueNetRoi || 0) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400')}>{(totals.trueNetRoi || 0).toFixed(1)}%</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Avg CPC</p>
                  <p className="text-xl font-black text-teal-600 dark:text-teal-400 mt-1">${(totals.avgCpc || 0).toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Total Orders</p>
                  <p className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{totals.totalResults || 0}</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Avg CPM</p>
                  <p className="text-xl font-black text-blue-600 dark:text-blue-400 mt-1">${(totals.avgCpm || 0).toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Avg CTR</p>
                  <p className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{(totals.avgCtr || 0).toFixed(2)}%</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Avg AOV</p>
                  <p className="text-xl font-black text-purple-600 dark:text-purple-400 mt-1">${(totals.avgAov || 0).toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Avg CVR</p>
                  <p className="text-xl font-black text-cyan-600 dark:text-cyan-400 mt-1">{(totals.avgCvr || 0).toFixed(2)}%</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Net Profit</p>
                  <p className={cn('text-xl font-black mt-1', (totals.totalNetProfit || 0) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400')}>${(totals.totalNetProfit || 0).toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Profit per Order</p>
                    <CircleDollarSign className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                  </div>
                  <p className={cn('text-xl font-black mt-1', (totals.profitPerOrder || 0) >= 0 ? 'text-violet-600 dark:text-violet-400' : 'text-rose-600 dark:text-rose-400')}>${(totals.profitPerOrder || 0).toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Net Margin</p>
                  <p className={cn('text-xl font-black mt-1', (totals.blendedNetProfitMargin || 0) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400')}>{(totals.blendedNetProfitMargin || 0).toFixed(1)}%</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">ACOS</p>
                  <p className="text-xl font-black text-orange-600 dark:text-orange-400 mt-1">{(totals.blendedAcos || 0).toFixed(1)}%</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Avg Hook Rate</p>
                  <p className="text-xl font-black text-pink-600 dark:text-pink-400 mt-1">{(totals.avgHookRate || 0).toFixed(1)}%</p>
                </CardContent>
              </Card>
              <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-bold">Fatigue Index</p>
                  <p className={cn('text-xl font-black mt-1', (totals.creativeFatigueIndex || 0) >= 50 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400')}>{(totals.creativeFatigueIndex || 0).toFixed(0)}/100</p>
                </CardContent>
              </Card>
            </div>

            <QuarantineSection
              quarantinedCampaigns={rawAuditData?.quarantinedCampaigns || []}
              quarantinedAds={(rawAuditData?.ads || []).filter(ad => ad && ad.isQuarantined && !includedQuarantinedAdIds.includes(ad.id))}
              includedIds={includedQuarantinedIds || []}
              includedAdIds={includedQuarantinedAdIds || []}
              onToggleInclude={handleToggleQuarantine}
              onToggleIncludeAd={handleToggleQuarantineAd}
            />

            {/* Campaign Matrix Card with Control Bar */}
            <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 shadow-lg rounded-2xl">
              <CardHeader className="pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Multi-Campaign Comparative Matrix
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                    <Input
                      placeholder="Search campaign..."
                      value={campaignSearch}
                      onChange={(e) => setCampaignSearch(e.target.value)}
                      className="w-44 h-8 pl-8 text-xs bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 rounded-xl"
                    />
                  </div>
                  <select
                    value={campaignVerdictFilter}
                    onChange={(e) => setCampaignVerdictFilter(e.target.value)}
                    className="h-8 text-xs rounded-xl px-3 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-medium focus:outline-none"
                  >
                    <option value="ALL">All Verdicts</option>
                    <option value="SCALE">SCALE</option>
                    <option value="OPTIMIZE">OPTIMIZE</option>
                    <option value="KILL">KILL</option>
                    <option value="INSUFFICIENT_DATA">INSUFFICIENT DATA</option>
                  </select>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1500px] text-left text-xs text-slate-700 dark:text-slate-300 border-collapse">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 border-b-2 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <tr>
                        <th onClick={() => handleSortCampaign('name')} className="px-6 py-4 font-bold whitespace-nowrap cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Campaign Name {renderSortIcon('name', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('spend')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Spend {renderSortIcon('spend', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('revenue')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Revenue {renderSortIcon('revenue', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('purchases')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Purchases {renderSortIcon('purchases', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('roas')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          ROAS {renderSortIcon('roas', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('cogs')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          COGS {renderSortIcon('cogs', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('netProfit')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Net Profit {renderSortIcon('netProfit', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('profitPerOrder')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Profit / Order {renderSortIcon('profitPerOrder', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('cpa')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          CPA {renderSortIcon('cpa', campaignSort)}
                        </th>       
                        <th onClick={() => handleSortCampaign('aov')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          AOV {renderSortIcon('aov', campaignSort)}
                        </th>       
                        <th onClick={() => handleSortCampaign('ctr')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          CTR {renderSortIcon('ctr', campaignSort)}
                        </th>       
                        <th className="px-4 py-4 font-bold whitespace-nowrap text-center">Scaling Boost</th>
                        <th onClick={() => handleSortCampaign('projectedProfit')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Projected Profit {renderSortIcon('projectedProfit', campaignSort)}
                        </th>
                        <th onClick={() => handleSortCampaign('verdict')} className="px-6 py-4 font-bold whitespace-nowrap text-center cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Verdict {renderSortIcon('verdict', campaignSort)}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
                      {filteredAndSortedCampaigns.map((camp) => {
                        if (!camp) return null;
                        const adjustedNetProfit = getAdjustedNetProfit(camp, cogsPerUnit);
                        const ppo = getCampaignProfitPerOrder(camp, cogsPerUnit);
                        const totalCogs = getCampaignCogs(camp, cogsPerUnit);
                        const boostFactor = precise.divide(precise.add(100, camp.scalingBoost ?? 0), 100);
                        const projectedProfit = isValidNumber(adjustedNetProfit) ? precise.multiply(adjustedNetProfit, boostFactor) : 'N/A';

                        return (
                          <tr key={camp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4">
                              <TruncatedText text={camp.name || ''} maxWidth="max-w-[220px]" className="font-medium text-slate-800 dark:text-slate-200" />
                            </td>
                            <td className="px-4 py-4 text-right"><MetricCell value={camp.spend} format="currency" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={camp.revenue} format="currency" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={camp.purchases} format="number" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={camp.roas} format="roas" className="font-bold text-emerald-600 dark:text-emerald-400" /></td>
                            <td className="px-4 py-4 text-right">
                              <MetricCell value={totalCogs} format="currency" className="font-bold text-orange-600 dark:text-orange-400" />
                            </td>
                            <td className="px-4 py-4 text-right">
                              <MetricCell
                                value={adjustedNetProfit}
                                format="currency"
                                className={cn(
                                  'font-bold',
                                  isValidNumber(adjustedNetProfit) && adjustedNetProfit >= 0
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-rose-600 dark:text-rose-400'
                                )}
                              />
                            </td>
                            <td className="px-4 py-4 text-right">
                              <MetricCell
                                value={ppo}
                                format="currency"
                                className={cn(
                                  'font-bold',
                                  isValidNumber(ppo) && ppo >= 0
                                    ? 'text-violet-600 dark:text-violet-400'
                                    : 'text-rose-600 dark:text-rose-400'
                                )}
                              />
                            </td>
                            <td className="px-4 py-4 text-right">
                              <MetricCell value={camp.cpa} format="currency" className="font-semibold text-amber-600 dark:text-amber-400" />
                            </td>
                            <td className="px-4 py-4 text-right">
                              <MetricCell value={camp.aov} format="currency" className="font-semibold text-purple-600 dark:text-purple-400" />
                            </td>
                            <td className="px-4 py-4 text-right">
                              <MetricCell value={camp.ctr} format="percentage" className="font-semibold text-indigo-600 dark:text-indigo-400" />
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex items-center justify-center gap-2">
                                <input
                                  type="range"
                                  min={0}
                                  max={100}
                                  step={5}
                                  value={camp.scalingBoost ?? 0}
                                  onChange={(e) => handleScalingBoostChange(camp.id, parseInt(e.target.value))}
                                  className="w-24 accent-indigo-600"
                                />
                                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">+{camp.scalingBoost ?? 0}%</span>
                              </div>
                            </td>
                            <td className="px-4 py-4 text-right">
                              <MetricCell
                                value={projectedProfit}
                                format="currency"
                                className={cn(
                                  'font-bold',
                                  isValidNumber(projectedProfit) && projectedProfit >= 0
                                    ? 'text-indigo-600 dark:text-indigo-400'
                                    : 'text-rose-600 dark:text-rose-400'
                                )}
                              />
                            </td>
                            <td className="px-6 py-4 text-center">{getVerdictBadge(camp.verdict)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Ad Creative Matrix Card with Control Bar */}
            <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 shadow-lg rounded-2xl">
              <CardHeader className="pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Ad Creative Performance & Fatigue Analysis
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                    <Input
                      placeholder="Search ad or campaign..."
                      value={adSearch}
                      onChange={(e) => setAdSearch(e.target.value)}
                      className="w-44 h-8 pl-8 text-xs bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 rounded-xl"
                    />
                  </div>
                  <select
                    value={adStatusFilter}
                    onChange={(e) => setAdStatusFilter(e.target.value)}
                    className="h-8 text-xs rounded-xl px-3 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-medium focus:outline-none"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="WINNER">WINNER</option>
                    <option value="UNDERPERFORMING">UNDERPERFORMING</option>
                    <option value="FATIGUED">FATIGUED</option>
                  </select>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1700px] text-left text-xs text-slate-700 dark:text-slate-300 border-collapse">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 border-b-2 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <tr>
                        <th onClick={() => handleSortAd('adName')} className="px-6 py-4 font-bold whitespace-nowrap cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Ad Name {renderSortIcon('adName', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('spend')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Spend {renderSortIcon('spend', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('impressions')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Impressions {renderSortIcon('impressions', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('clicks')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Clicks {renderSortIcon('clicks', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('results')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Results {renderSortIcon('results', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('roas')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          ROAS {renderSortIcon('roas', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('ctr')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          CTR {renderSortIcon('ctr', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('cpc')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          CPC {renderSortIcon('cpc', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('outboundCtr')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Outbound CTR {renderSortIcon('outboundCtr', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('outboundCpc')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Outbound CPC {renderSortIcon('outboundCpc', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('cvr')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          CVR {renderSortIcon('cvr', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('hookRate')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Hook Rate {renderSortIcon('hookRate', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('holdRate')} className="px-4 py-4 font-bold whitespace-nowrap text-right text-indigo-500 dark:text-indigo-400 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Hold Rate {renderSortIcon('holdRate', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('videoRetention25')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Vid. Ret. 25% {renderSortIcon('videoRetention25', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('videoRetention50')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Vid. Ret. 50% {renderSortIcon('videoRetention50', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('videoRetention75')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Vid. Ret. 75% {renderSortIcon('videoRetention75', adSort)}
                        </th>
                        <th onClick={() => handleSortAd('frequency')} className="px-4 py-4 font-bold whitespace-nowrap text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 group">
                          Frequency {renderSortIcon('frequency', adSort)}
                        </th>
                        <th className="px-6 py-4 font-bold whitespace-nowrap text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
                      {filteredAndSortedAds.map((ad) => {
                        if (!ad) return null;
                        return (
                          <tr key={ad.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4">
                              <TruncatedText text={ad.adName || ''} maxWidth="max-w-[200px]" className="font-medium text-slate-800 dark:text-slate-200" />
                            </td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.spend} format="currency" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.impressions} format="number" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.clicks} format="number" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.results} format="number" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.roas} format="roas" className="font-bold text-emerald-600 dark:text-emerald-400" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.ctr} format="percentage" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.cpc} format="currency" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.outboundCtr} format="percentage" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.outboundCpc} format="currency" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.cvr} format="percentage" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.hookRate} format="percentage" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.holdRate} format="percentage" className="font-bold text-indigo-600 dark:text-indigo-400" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.videoRetention25} format="percentage" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.videoRetention50} format="percentage" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.videoRetention75} format="percentage" /></td>
                            <td className="px-4 py-4 text-right"><MetricCell value={ad.frequency} format="number" /></td>
                            <td className="px-6 py-4 text-center">{getAdFatigueBadge(ad)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 shadow-lg rounded-2xl">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Executive PDF Report Customization
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="agencyName" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <Building className="w-3 h-3" /> Agency / Auditor Name
                  </Label>
                  <Input
                    id="agencyName"
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    className="bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="auditPeriod" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> Audit Date Range
                  </Label>
                  <Input
                    id="auditPeriod"
                    value={auditPeriod}
                    onChange={(e) => setAuditPeriod(e.target.value)}
                    className="bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-xl"
                  />
                </div>
                <div className="space-y-2 md:col-span-3">
                  <Label htmlFor="strategicNotes" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <FileText className="w-3 h-3" /> Strategic Notes & Recommendations
                  </Label>
                  <Textarea
                    id="strategicNotes"
                    rows={5}
                    value={strategicNotes}
                    onChange={(e) => setStrategicNotes(e.target.value)}
                    className="bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-xl"
                  />
                </div>
                <div className="md:col-span-3 flex justify-end">
                  <Button onClick={handleOpenPdfPreview} className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl text-xs font-bold shadow-lg transition-all">
                    <Printer className="w-4 h-4 mr-2" /> Generate & Preview PDF Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {isPdfModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-5xl h-[90vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Executive PDF Preview</h2>
              <div className="flex items-center gap-2">
                <Button
                  onClick={handlePrintPdf}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg"
                >
                  <Printer className="w-4 h-4 mr-2" /> Print / Save as PDF
                </Button>
                <Button variant="outline" onClick={() => setIsPdfModalOpen(false)} className="rounded-lg">
                  Close
                </Button>
              </div>
            </div>
            <iframe
              ref={iframeRef}
              srcDoc={pdfModalContent}
              className="w-full flex-1 border-none"
              title="PDF Preview"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Main App Router Setup supporting both Dashboard and Legal Pages
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainDashboard />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund" element={<Refund />} />
      </Routes>
    </Router>
  );
}
