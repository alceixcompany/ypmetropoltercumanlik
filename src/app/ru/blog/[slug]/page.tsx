import IntlBlogPost, { intlPostMetadata, intlPostParams } from '@/components/IntlBlogPost';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => intlPostParams('ru');

export async function generateMetadata({ params }: Props) {
  return intlPostMetadata('ru', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <IntlBlogPost locale="ru" slug={(await params).slug} />;
}
