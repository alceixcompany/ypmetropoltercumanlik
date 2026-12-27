import type { IntlLocale } from '@/lib/intl-pages';
import { arabicPosts } from './ar';
import { otherPosts } from './other';
import type { IntlPost } from './types';

export type { IntlPost } from './types';
export const intlPosts: readonly IntlPost[] = [...arabicPosts, ...otherPosts];
export const intlPostPath = (post: Pick<IntlPost, 'locale' | 'slug'>) => '/' + post.locale + '/blog/' + post.slug;
export const getIntlPost = (locale: IntlLocale, slug: string) => intlPosts.find((p) => p.locale === locale && p.slug === slug);
export const intlPostsFor = (locale: IntlLocale) => intlPosts.filter((p) => p.locale === locale);
