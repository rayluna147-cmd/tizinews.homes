export interface BrandPackageItem {
  packageName: string;
  price: number;
  originalPrice: number | null;
  traffic: number;
  trafficUnit: 'GB' | 'TB';
  billingCycle: '月付' | '季付' | '半年付' | '年付' | '按量';
  couponCode: string;
  discountVerified: boolean;
  source: string;
  verifiedAt: string;
}

export interface BrandSource {
  label: string;
  url?: string;
  note: string;
  date: string;
}

export interface BrandRecord {
  id: string;
  name: string;
  englishName: string;
  slug: string;
  logo: string;
  description: string;
  officialUrl: string;
  registrationUrl: string;
  couponCode: string;
  monthlyPrice: number;
  monthlyTraffic: number;
  billingCycle: string;
  displayRank: number;
  featured: boolean;
  packageData: BrandPackageItem[];
  protocolData: {
    supported: string[];
    verified: boolean;
    note: string;
  };
  routeData: {
    type: string;
    verified: boolean;
    note: string;
  };
  clientCompatibility: {
    windows: string[];
    macos: string[];
    android: string[];
    ios: string[];
    verified: boolean;
    note: string;
  };
  verifiedFacts: string[];
  unverifiedFacts: string[];
  advantages: string[];
  limitations: string[];
  editorialReview: {
    summary: string;
    rankingReason: string;
    reviewPath: string;
  };
  testReports: {
    status: string;
    lastAttempt: string | null;
    note: string;
  };
  sources: BrandSource[];
  updatedAt: string;
  status: 'active' | 'paused' | 'archived';
}

export interface PriceHistoryEntry {
  brandId: string;
  brandName: string;
  packageName: string;
  oldPrice: number | null;
  newPrice: number;
  trafficGB: number;
  couponCode: string;
  changedAt: string;
  note: string;
}
