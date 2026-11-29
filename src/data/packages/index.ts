import packagesRaw from './packages.json';
import historyRaw from './price-history.json';
import type { BrandPackageItem, PriceHistoryEntry } from '../types';

export interface PackageWithBrand extends BrandPackageItem {
  brandId: string;
}

export function getAllPackages(): PackageWithBrand[] {
  return packagesRaw as PackageWithBrand[];
}

export function getPriceHistory(brandId?: string): PriceHistoryEntry[] {
  const all = historyRaw as PriceHistoryEntry[];
  return brandId ? all.filter((item) => item.brandId === brandId) : all;
}
