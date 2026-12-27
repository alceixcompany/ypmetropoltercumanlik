import IntlBlogPost, { intlPostMetadata, intlPostParams } from '@/components/IntlBlogPost';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => intlPostParams('de');

export async function generateMetadata({ params }: Props) {
  return intlPostMetadata('de', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <IntlBlogPost locale="de" slug={(await params).slug} />;
}
