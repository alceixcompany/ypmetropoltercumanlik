import IntlBlogPost, { intlPostMetadata, intlPostParams } from '@/components/IntlBlogPost';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => intlPostParams('fr');

export async function generateMetadata({ params }: Props) {
  return intlPostMetadata('fr', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <IntlBlogPost locale="fr" slug={(await params).slug} />;
}
