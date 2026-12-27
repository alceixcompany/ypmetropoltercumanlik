import IntlHubPage, { intlHubMetadata } from '@/components/IntlHubPage';

export const generateMetadata = () => intlHubMetadata('fr');

export default function Page() {
  return <IntlHubPage locale="fr" />;
}
