import IntlBlogPost, { intlPostMetadata, intlPostParams } from '@/components/IntlBlogPost';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => intlPostParams('fa');

export async function generateMetadata({ params }: Props) {
  return intlPostMetadata('fa', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <IntlBlogPost locale="fa" slug={(await params).slug} />;
}
