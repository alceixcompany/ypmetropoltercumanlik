import IntlLandingPage, { intlMetadata, intlStaticParams } from '@/components/IntlLandingPage';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return intlStaticParams('fa');
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return intlMetadata('fa', slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <IntlLandingPage locale="fa" slug={slug} />;
}
