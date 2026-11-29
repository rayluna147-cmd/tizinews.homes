import type { BrandRecord } from '../types';

const brandModules = import.meta.glob<{ default: BrandRecord }>('./*.json', { eager: true });

export const DEFAULT_FEATURED_LIMIT = 6;

export function getAllBrands(): BrandRecord[] {
  return Object.values(brandModules)
    .map((mod) => mod.default)
    .filter((b) => b && b.status !== 'archived')
    .sort((a, b) => a.displayRank - b.displayRank);
}

export function getFeaturedBrands(limit = DEFAULT_FEATURED_LIMIT): BrandRecord[] {
  return getAllBrands()
    .filter((b) => b.featured)
    .slice(0, limit);
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return getAllBrands().find((b) => b.slug === slug);
}

export function getBrandById(id: string): BrandRecord | undefined {
  return getAllBrands().find((b) => b.id === id);
}

export function getPricePerGB(brand: Pick<BrandRecord, 'monthlyPrice' | 'monthlyTraffic'>): string {
  if (!brand.monthlyTraffic || brand.monthlyTraffic <= 0) return '—';
  return (brand.monthlyPrice / brand.monthlyTraffic).toFixed(2);
}

export function generateBrandKeywords(brand: BrandRecord): string[] {
  const n = brand.name;
  return [
    `${n}测评`,
    `${n}推荐`,
    `${n}价格`,
    `${n}套餐`,
    `${n}优惠码`,
    `${n}官网`,
    `${n}优缺点`,
    `${n}使用体验`,
    `${n}对比`,
    `${n}替代品`,
  ];
}
