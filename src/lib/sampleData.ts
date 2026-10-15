import { Client } from '@/lib/types';

export const SAMPLE_CLIENTS: Client[] = [
  { id: 1, name: 'Acme DTC', workspace: 'E-commerce', campaigns: 10, spend: 8500.00 },
  { id: 2, name: 'TechFlow SaaS', workspace: 'B2B SaaS', campaigns: 5, spend: 4200.00 },
];

export const DEFAULT_SAMPLE_CSV = `Campaign Name,Delivery Status,Spend,Revenue,Purchases,Cost per Purchase,ROAS,CTR,CPC,Reach,Impressions,Clicks,Add to Cart,Unique Clicks,3-Second Video Views,ThruPlay,Frequency,Hook Rate,Hold Rate,COGS per Unit
US - DTO - Broad Buyers Scale,Active,850.00,3272.50,45,18.89,3.85,3.37,0.27,45000,95000,3200,120,2900,45000,38000,2.11,47.37,84.44,12.50
UK - LAL 1% - Top Product Scale,Active,1200.00,5040.00,60,20.00,4.20,3.42,0.29,60000,120000,4100,165,3700,58000,49000,2.00,48.33,84.48,15.00
FR - Retargeting - Hot Audience Winner,Active,400.00,2040.00,32,12.50,5.10,5.14,0.22,18000,35000,1800,85,1600,19000,16000,1.94,54.29,84.21,10.00
DE - Advantage+ Shopping - Scale,Active,1500.00,5850.00,70,21.43,3.90,3.31,0.28,75000,160000,5300,190,4800,74000,62000,2.13,46.25,83.78,18.00
IT - Interest - Best Sellers Scale,Active,600.00,2100.00,28,21.43,3.50,3.23,0.29,30000,65000,2100,75,1900,31000,26000,2.17,47.69,83.87,14.00
US - Interest - Cold Cold Testing (Bleed),Active,950.00,114.00,1,950.00,0.12,0.60,1.06,80000,150000,900,3,800,25000,19000,1.88,16.67,76.00,20.00
UK - Broad - Unproven Creative (Bleed),Paused,750.00,0.00,0,0.00,0.00,0.59,1.15,65000,110000,650,1,590,18000,13000,1.69,16.36,72.22,22.00
FR - LAL 5% - Broad Test (Bleed),Active,1100.00,231.00,2,550.00,0.21,0.61,1.00,90000,180000,1100,5,980,30000,23000,2.00,16.67,76.67,11.00
DE - Lookalike 10% - Broad (Bleed),Paused,850.00,0.00,0,0.00,0.00,0.62,1.06,70000,130000,800,0,720,21000,16000,1.86,16.15,76.19,16.00
ES - Broad - Test Angle 2 (Bleed),Active,650.00,117.00,1,650.00,0.18,0.53,1.30,50000,95000,500,2,450,15000,11000,1.90,15.79,73.33,19.00`;

export const SAMPLE_DATA_MAP: Record<number, string> = {
  1: DEFAULT_SAMPLE_CSV,
  2: `Campaign Name,Delivery Status,Spend,Revenue,Purchases,Cost per Purchase,ROAS,CTR,CPC,Reach,Impressions,Clicks,Add to Cart,Unique Clicks,3-Second Video Views,ThruPlay,Frequency,Hook Rate,Hold Rate,COGS per Unit
US - Search - Brand Terms,Active,500.00,2500.00,25,20.00,5.00,4.50,0.20,20000,40000,1800,50,1500,0,0,2.00,0,0,5.00
US - Search - Competitor Terms,Active,800.00,1600.00,16,50.00,2.00,2.00,0.40,30000,60000,1200,30,1000,0,0,2.10,0,0,15.00
US - Display - Retargeting,Active,300.00,900.00,9,33.33,3.00,1.50,0.15,50000,100000,1500,20,1200,0,0,1.50,0,0,10.00
EU - Search - Generic Terms,Active,1200.00,1200.00,8,150.00,1.00,1.00,0.60,60000,150000,1500,10,800,0,0,2.50,0,0,40.00
US - Video - Top of Funnel,Active,2000.00,1000.00,5,400.00,0.50,0.50,1.00,100000,300000,1500,5,500,150000,100000,3.00,35.00,70.00,60.00`
};
