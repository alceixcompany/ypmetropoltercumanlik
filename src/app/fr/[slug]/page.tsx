import IntlLandingPage, { intlMetadata, intlStaticParams } from '@/components/IntlLandingPage';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return intlStaticParams('fr');
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return intlMetadata('fr', slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <IntlLandingPage locale="fr" slug={slug} />;
}
