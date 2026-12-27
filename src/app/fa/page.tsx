import IntlHubPage, { intlHubMetadata } from '@/components/IntlHubPage';

export const generateMetadata = () => intlHubMetadata('fa');

export default function Page() {
  return <IntlHubPage locale="fa" />;
}
