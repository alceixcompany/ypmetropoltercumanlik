import IntlHubPage, { intlHubMetadata } from '@/components/IntlHubPage';

export const generateMetadata = () => intlHubMetadata('ru');

export default function Page() {
  return <IntlHubPage locale="ru" />;
}
