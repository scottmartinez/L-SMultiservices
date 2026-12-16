import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE } from '../consts';

export async function GET(context) {
  const posts = (await getCollection('noticias', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: `${SITE.name} | Noticias`,
    description: SITE.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/noticias/${post.id}/`,
    })),
    customData: '<language>es-ni</language>',
  });
}
