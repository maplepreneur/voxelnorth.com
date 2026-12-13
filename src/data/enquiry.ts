import { services } from './services';

export const budgets = [
  'Not sure yet', 'Under $1,500', '$1,500 to $3,000', '$3,000 to $6,000',
  '$6,000 to $9,999', '$10,000 or more', 'Monthly support'
];
export const interests = services.flatMap(service => [
  { value: service.slug, label: service.name },
  ...service.packages.map(plan => ({
    value: service.slug + ':' + plan.name,
    label: service.name + ' — ' + plan.name
  }))
]);
interests.push({ value: 'other', label: 'Something else / not sure' });
export const siteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '';
export const sender = import.meta.env.PUBLIC_FROM_EMAIL || '';
