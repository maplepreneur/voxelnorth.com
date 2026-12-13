export const areas = ['Canada'];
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
  recurringCosts?: string;
  title: string;
  pitch: string;
  ctaText: string;
  ctaHeading: string;
  additionalCosts: string;
  intro: string;
  examples: [string, string][];
  packages: Package[];
  terms: string;
  questions: [string, string][];
}

const carePrice = 125;
const appCosts = `Care ($${carePrice}/month) or a higher plan is required, plus separate hosting fees.`;
export const webApps: Service = {
  slug: 'web-app-development',
  name: 'Custom web apps',
  title: 'Custom Software & Web App Development in Canada',
  summary: 'Client portals, booking systems and internal tools that show your team who’s responsible for the next step.',
  recurringCosts: appCosts,
  additionalCosts: appCosts,
  pitch: 'When a spreadsheet stops working.',
  intro: 'A job changes hands and someone has to chase an update. Voxel North builds custom web apps that put the history, owner and next action in one place.',
  ctaText: 'Discuss my app',
  ctaHeading: 'Where does your team lose track of a task?',
  examples: [
    ['Client portals', 'Give clients a place to sign in, share documents and check the status of a project without chasing updates by email.'],
    ['Booking systems', 'Let customers reserve a time while your team manages availability, cancellations and reminders.'],
    ['Internal tools', 'Bring job assignments, approvals and reporting into one workspace with different permissions for staff and managers.']
  ],
  packages: [{
    name: 'Full web app',
    price: 10000,
    audience: 'For businesses that need a custom application from design through launch.',
    features: ['Workflow planning and interface design', 'Responsive front end, server and database', 'User accounts, permissions and integrations as needed', 'Testing and deployment']
  }],
  terms: `${appCosts} I’ll estimate hosting based on usage and storage before you commit.`,
  questions: [
    ['What affects the build price?', 'The number of workflows, user roles, integrations and any existing data we need to move determine the scope of the build.'],
    ['What happens after launch?', 'Your monthly plan covers routine maintenance and uptime checks. I quote new features separately.']
  ]
};

export const services: Service[] = [
  {
    slug: 'web-design',
    name: 'Web design',
    title: 'Webflow Website Design for Canadian Businesses',
    summary: 'Webflow websites that help customers find the right service, book a visit or ask for a quote on their phone.',
    additionalCosts: 'Webflow hosting, paid tools and copywriting are separate.',
    pitch: 'Make the first enquiry easy.',
    intro: 'Someone finds your business on their phone. Can they tell if you cover their area, see what you offer and ask for a quote? Voxel North designs Webflow websites around those decisions.',
    ctaText: 'Plan my website',
    ctaHeading: 'What should a customer be able to do on your site?',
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
    title: 'Shopify Store Development & Migrations in Canada',
    summary: 'Custom Shopify themes and store migrations that make it easy for customers to compare products and place an order.',
    additionalCosts: 'Shopify subscriptions, paid themes and apps are separate.',
    pitch: 'A Shopify store built around your products.',
    intro: 'We build custom themes, turn finished designs into working storefronts and move existing stores to Shopify. Your customers can find the right product, and your team can manage the catalogue.',
    ctaText: 'Talk about my Shopify store',
    ctaHeading: 'What would you like to change in your store?',
    examples: [
      ['Help buyers choose', 'Organize your catalogue into collections with product details and navigation that make the right item easy to find.'],
      ['Sell online and in person', 'Configure local pickup, delivery or shipping and map how orders make their way to the right location.'],
      ['Move an existing store', 'Map products and variants, redirect old links and test a complete order before switching the domain.']
    ],
    packages: [
      { name: 'Launch', price: 2500, audience: 'For your first branded storefront.', features: ['Up to 25 products', 'Payments and tax setup', 'Shipping or local pickup'] },
      { name: 'Growth', price: 5000, audience: 'For a growing catalogue or platform move.', features: ['Everything in Launch, up to 100 products', 'Custom sections and store migration', 'Email, abandoned carts and reviews'] },
      { name: 'Custom', price: 7500, audience: 'For more complex sales operations.', features: ['Custom order forms and wholesale pricing', 'Register or inventory sync', 'One workflow automation'] }
    ],
    terms: 'Extra products are $150 per batch of 25. You supply product details and photos. Shopify subscriptions, paid themes and apps are separate. Migration scope depends on your current store.',
    questions: [
      ['Can I sell in more than one language?', 'Yes. We’ll decide which pages and product details need translation, then set the language and currency options for each market. I’ll quote the work for your catalogue.'],
      ['Can I keep using my current domain?', 'Yes. We’ll check your domain settings and plan the cutover once your checkout and shipping options have been tested.'],
      ['Can you work on a store that’s already live?', 'Yes. I can quote a theme update, a new product template or an integration separately.']
    ]
  },
  {
    slug: 'business-automation',
    name: 'Business automation',
    title: 'Business Automation & Workflow Integration in Canada',
    summary: 'Connect your forms, sales tools and calendars so a new request gets to the right person with a reminder to follow up.',
    additionalCosts: 'Tool subscriptions and ongoing support are quoted separately.',
    pitch: 'One request. No retyping.',
    intro: 'When a quote request lands in an inbox, someone still has to enter the lead, assign the job and remember to call. Voxel North connects the tools that handle those steps.',
    ctaText: 'Describe a workflow',
    ctaHeading: 'Which task keeps landing back on your desk?',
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
  webApps,
  {
    slug: 'website-maintenance',
    name: 'Website maintenance',
    title: 'Website Maintenance for Webflow, Shopify & Custom Apps',
    summary: 'Monthly content updates, uptime checks and support for Webflow sites, Shopify stores and custom web apps.',
    additionalCosts: 'Extra work and automation support are quoted separately.',
    pitch: 'Keep the details current.',
    intro: 'Holiday hours change. A booking link moves. Your website needs someone to catch the small things customers rely on. Work directly with Chris Bishop on a monthly support plan.',
    ctaText: 'Discuss monthly support',
    ctaHeading: 'What needs regular attention on your site?',
    examples: [
      ['Keep content fresh', 'Send new hours, service photos or product updates for the next round of edits.'],
      ['Check the essentials', 'Monitor uptime and catch small issues with page speed, search visibility and links.'],
      ['Protect your enquiry flow', 'With Growth, I test forms or booking links and send a short monthly summary of what changed.']
    ],
    packages: [
      { name: 'Care', price: carePrice, audience: 'For sites with occasional changes.', features: ['Routine updates and uptime checks', 'Minor SEO and speed fixes', 'About 1 hour of content edits per month'] },
      { name: 'Growth', price: 250, audience: 'For active websites and stores.', features: ['Everything in Care', 'About 2 hours of edits per month in total', 'Form or booking checks', 'Short monthly summary'] }
    ],
    terms: 'Monthly plans cover Webflow, Shopify and custom web apps. Web apps require Care or higher, plus separate hosting. I’ll confirm response times and edit allowances with you. Extra work and automation support are quoted separately.',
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
