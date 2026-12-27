import IntlHubPage, { intlHubMetadata } from '@/components/IntlHubPage';

export const generateMetadata = () => intlHubMetadata('ar');

export default function Page() {
  return <IntlHubPage locale="ar" />;
}
