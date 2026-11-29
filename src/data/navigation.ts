export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/recommend/' },
  { label: '品牌测评', href: '/reviews/' },
  { label: '客户端', href: '/clients/' },
  { label: '线路与协议', href: '/routes/' },
  { label: '教程指南', href: '/guides/' },
  { label: '行业资讯', href: '/news/' },
];

export const SITE_META = {
  brand: 'TIZINEWS',
  brandCn: '梯子观察',
  slogan: '选之前，先看资料；买之前，先看测评。',
  url: 'https://tizinews.homes',
  affiliateDisclosure:
    '含推广链接，通过此链接注册可能为本站带来佣金。本站会尽可能区分公开资料、独立测试和商业推广内容。',
  rankingDisclosure:
    '本站编辑推荐顺序不等同于独立性能测试排名。当前排序由本站按已披露的月付标价、月流量与编辑展示规则整理，尚未完成的线路与测速项目均已明确标注为待核验。',
  couponDisclosure: '优惠码及实际优惠以服务商结算页面为准。',
};
