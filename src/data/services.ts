export const areas = ['East Gwillimbury', 'Newmarket', 'Aurora', 'Markham'];
export const email = import.meta.env.PUBLIC_CONTACT_EMAIL || '';

export interface Package {
  name: string;
  price: number;
  audience: string;
  features: string[];
}

export interface Service {
  slug: string;
  name: string;
  summary: string;
  pitch: string;
  intro: string;
  examples: [string, string][];
  packages: Package[];
  terms: string;
  questions: [string, string][];
}

export const services: Service[] = [
  {
    slug: 'web-design',
    name: 'Web design',
    summary: 'Fast, custom Webflow websites that turn local searches into calls and bookings.',
    pitch: 'Make it easy to book your business.',
    intro: 'Give customers a clear path from finding you on their phone to asking for a quote. I design and build Webflow sites for trades, clinics and local businesses across York Region.',
    examples: [
      ['Get found locally', 'Give each core service a place in search results with clear page titles, fast images and helpful local information.'],
      ['Turn visits into enquiries', 'Put the phone number, quote form or appointment calendar where customers need it, especially on mobile.'],
      ['Own your content', 'I’ll walk you through updating services, photos and opening hours in Webflow at handover.']
    ],
    packages: [
      { name: 'Starter', price: 1500, audience: 'For a local business getting online.', features: ['Up to 5 pages', 'Contact form', 'Mobile layout and search basics'] },
      { name: 'Standard', price: 3000, audience: 'For established businesses taking bookings.', features: ['Up to 10 pages', 'Quote or booking form', 'Mobile layout and search basics'] },
      { name: 'Premium', price: 6000, audience: 'For trades and multi-location businesses.', features: ['Service or location pages', 'Booking form', 'One workflow automation'] }
    ],
    terms: 'Each build includes launch help and a Webflow walkthrough. Hosting, paid tools and copywriting are separate.',
    questions: [
      ['Can you rebuild my current site?', 'Yes. I’ll review your existing pages, plan which URLs to keep and set up redirects for pages that move.'],
      ['What do I need before we start?', 'Bring your logo, photos, service details and examples of sites you like. We can scope additional content work together.']
    ]
  },
  {
    slug: 'shopify',
    name: 'Shopify stores',
    summary: 'Branded online stores with straightforward shopping, checkout and order management.',
    pitch: 'A Shopify store built around how you sell.',
    intro: 'Take your first order, move an existing catalogue or connect your online store to the sales counter. I build Shopify stores for independent retailers in York Region and across Canada.',
    examples: [
      ['Help buyers choose', 'Organize your catalogue into collections with product details and navigation that make the right item easy to find.'],
      ['Sell online and in person', 'Configure local pickup, delivery or shipping and map how orders make their way to the right location.'],
      ['Plan the switch', 'For migrations, review product data, check redirects and test a complete order before changing your domain.']
    ],
    packages: [
      { name: 'Launch', price: 2500, audience: 'For your first branded storefront.', features: ['Up to 25 products', 'Payments and tax setup', 'Shipping or local pickup'] },
      { name: 'Growth', price: 5000, audience: 'For a growing catalogue or platform move.', features: ['Everything in Launch, up to 100 products', 'Custom sections and store migration', 'Email, abandoned carts and reviews'] },
      { name: 'Custom', price: 7500, audience: 'For more complex sales operations.', features: ['Custom order forms and wholesale pricing', 'Register or inventory sync', 'One workflow automation'] }
    ],
    terms: 'Extra products are $150 per batch of 25. You supply product details and photos. Shopify subscriptions, paid themes and apps are separate. Migration scope depends on your current store.',
    questions: [
      ['Can I keep using my current domain?', 'Yes. We’ll check your domain settings and plan the cutover once your checkout and shipping options have been tested.'],
      ['Can you work on a store that’s already live?', 'Yes. I can quote a theme update, a new product template or an integration separately.']
    ]
  },
  {
    slug: 'business-automation',
    name: 'Business automation',
    summary: 'Connect your everyday tools and take repetitive work off your plate.',
    pitch: 'Spend less time moving data between tools.',
    intro: 'Show me one job you repeat every week. I’ll trace each handoff, find what can run automatically and build a workflow your team can monitor.',
    examples: [
      ['Leads and appointments', 'Record new enquiries in your CRM, assign follow-ups and remind customers about upcoming appointments.'],
      ['Orders and inventory', 'Pass Shopify order details to your fulfilment tools and flag low stock for review.'],
      ['Reporting and data entry', 'Sync spreadsheet rows with business software and send a weekly summary of outstanding jobs.']
    ],
    packages: [],
    terms: 'I quote each workflow based on the tools involved, the steps to automate and how often it runs. I’ll identify subscription costs and ongoing support separately.',
    questions: [
      ['Will I need to switch tools?', 'I’ll check the integrations and permissions available in your existing software first. Any new subscriptions are part of the proposal.'],
      ['What happens if a step fails?', 'We’ll agree on alerts, a manual fallback and who handles exceptions before the workflow goes live.']
    ]
  },
  {
    slug: 'website-maintenance',
    name: 'Website maintenance',
    summary: 'Ongoing edits, uptime checks and hands-on support for Webflow and Shopify.',
    pitch: 'Keep your site current and working.',
    intro: 'Get a developer who knows your website, checks it regularly and handles the small changes that pile up while you run your business.',
    examples: [
      ['Keep content fresh', 'Send new hours, service photos or product updates for the next round of edits.'],
      ['Check the essentials', 'Monitor uptime and catch small issues with page speed, search visibility and links.'],
      ['Protect your enquiry flow', 'With Growth, I test forms or booking links and send a short monthly summary of what changed.']
    ],
    packages: [
      { name: 'Care', price: 125, audience: 'For sites with occasional changes.', features: ['Routine updates and uptime checks', 'Minor SEO and speed fixes', 'About 1 hour of content edits per month'] },
      { name: 'Growth', price: 250, audience: 'For active websites and stores.', features: ['Everything in Care', 'About 2 hours of edits per month in total', 'Form or booking checks', 'Short monthly summary'] }
    ],
    terms: 'Monthly plans cover Webflow and Shopify. I’ll confirm response times and edit allowances with you. Extra work and automation support are quoted separately.',
    questions: [
      ['Do you support sites built by someone else?', 'Yes. I’ll review the current setup and any outstanding fixes before recommending a plan.'],
      ['Can I add a new page or feature?', 'Send the details and I’ll confirm what fits within your edit allowance. Larger additions get a separate estimate before work starts.']
    ]
  }
];

export const monthly = (service: Service) => service.slug === 'website-maintenance';
export function priceLabel(service: Service, plan = service.packages[0]) {
  if (!plan) return 'Custom quote';
  const amount = '$' + plan.price.toLocaleString('en-CA');
  return monthly(service) ? amount + '/month' : 'From ' + amount;
}

export function enquiryLink(service: Service, plan?: Package) {
  const params = new URLSearchParams({ service: service.slug });
  if (plan) params.set('plan', plan.name);
  return '/contact?' + params;
}
