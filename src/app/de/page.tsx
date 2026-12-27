import IntlHubPage, { intlHubMetadata } from '@/components/IntlHubPage';

export const generateMetadata = () => intlHubMetadata('de');

export default function Page() {
  return <IntlHubPage locale="de" />;
}
