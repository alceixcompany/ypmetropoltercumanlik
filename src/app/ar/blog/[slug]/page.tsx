import IntlBlogPost, { intlPostMetadata, intlPostParams } from '@/components/IntlBlogPost';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => intlPostParams('ar');

export async function generateMetadata({ params }: Props) {
  return intlPostMetadata('ar', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <IntlBlogPost locale="ar" slug={(await params).slug} />;
}
