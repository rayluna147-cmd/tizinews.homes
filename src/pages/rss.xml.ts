import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const reviews = await getCollection('reviews');
  const articles = await getCollection('articles');

  const items = [
    ...reviews.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: new Date(r.data.publishedAt),
      link: `/reviews/${r.id}/`,
    })),
    ...articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: new Date(a.data.publishedAt),
      link: `/${a.data.category}/${a.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: 'TIZINEWS 梯子观察',
    description: '中文梯子推荐、机场排行榜、品牌测评、套餐价格对比与客户端教程独立媒体',
    site: context.site ?? 'https://tizinews.homes',
    items,
    customData: '<language>zh-cn</language>',
  });
}
