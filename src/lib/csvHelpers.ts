export const normalizeKey = (key: string): string => {
  if (!key) return '';
  return key
    .toLowerCase()
    .replace(/[.%\-\s_]+/g, '')
    .replace(/[^a-z0-9]/g, '');
};

export const columnSynonyms: Record<string, string[]> = {
  spend: ['spend', 'amountspent', 'spent', 'cost', 'adspend', 'mediacost'],
  impressions: ['impressions', 'impr', 'imps'],
  clicks: ['clicks', 'click', 'linkclicks'],
  results: ['results', 'purchases', 'conversions', 'orders', 'result'],
  roas: ['roas', 'returnonadspend'],
  netprofit: ['netprofit', 'profit', 'netmargin'],
  hookrate: ['hookrate', 'hook', 'hookretention'],
  vidret25: ['vidret25', 'videoretention25', 'retention25', '25', 'videoviews25'],
  vidret50: ['vidret50', 'videoretention50', 'retention50', '50', 'videoviews50'],
  vidret75: ['vidret75', 'videoretention75', 'retention75', '75', 'videoviews75'],
  frequency: ['frequency', 'freq'],
  status: ['status', 'deliverystatus', 'campaignstatus', 'delivery'],
};

export const getMetricValue = (row: Record<string, any>, targetMetric: string): number | 'N/A' => {
  const synonyms = columnSynonyms[targetMetric] || [targetMetric];
  let rawValue: any = undefined;

  // 1. Exact match
  for (const key in row) {
    if (synonyms.includes(key.toLowerCase().replace(/\s/g, ''))) {
      rawValue = row[key];
      break;
    }
  }

  // 2. Normalized match
  if (rawValue === undefined) {
    const normalizedSynonyms = synonyms.map(normalizeKey);
    for (const key in row) {
      const normKey = normalizeKey(key);
      if (normalizedSynonyms.includes(normKey)) {
        rawValue = row[key];
        break;
      }
    }
  }

  // 3. Partial substring match
  if (rawValue === undefined) {
    for (const key in row) {
      const normKey = normalizeKey(key);
      for (const syn of synonyms.map(normalizeKey)) {
        if (syn.length > 0 && normKey.includes(syn)) {
          rawValue = row[key];
          break;
        }
      }
      if (rawValue !== undefined) break;
    }
  }

  if (rawValue === undefined || rawValue === null || rawValue === '') return 'N/A';
  
  // Clean and parse the value
  const cleaned = String(rawValue).replace(/[^0-9.\-]/g, '');
  if (cleaned === '' || cleaned === '-') return 'N/A';
  
  const num = parseFloat(cleaned);
  return isNaN(num) ? 'N/A' : num;
};
