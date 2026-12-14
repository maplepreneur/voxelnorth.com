export const products = [
  {
    slug: 'allison-health',
    name: 'Allison Health',
    audience: 'Ontario clinics',
    tagline: 'More time for your team.',
    overview: 'Track staff credentials, fill open shifts, prepare payroll and keep up with equipment checks across clinic locations.',
    preview: 'The timesheet was approved. What if the hours change?',
    introduction: 'We’re building Allison Health for independent Ontario clinics. It brings staff credentials, scheduling, payroll preparation and equipment checks together. Clinics keep their existing medical record system for patient care.',
    credit: 'We’re building Allison Health with cardiac nurse practitioner Allison Bishop to help independent Ontario clinics manage staffing, hours and daily operations.',
    team: 'We’re building Allison Health with co-founder and CEO Allison Bishop, a cardiac nurse practitioner. Her experience in clinic settings shapes the product, and Voxel North leads software development.',
    context: 'Clinics can export approved hours to their existing payroll provider. Running payroll through Allison is planned as an optional add-on.',
    outcome: 'A clear record of who approved what.',
    takeaway: 'We built Allison to keep both versions. The clinic can trace the original 40 hours, the correction and the separate approval for 39 hours.',
    story: 'One timesheet, two locations',
    steps: [
      {
        label: 'Record',
        title: 'Two sites add up to 40 hours.',
        body: 'Jamie works at two locations for the same clinic. The North site records 24 hours and South records 16. A reviewer approves all 40 hours for the week.',
      },
      {
        label: 'Correct',
        title: 'South catches a one-hour error.',
        body: 'Jamie worked 15 hours at South. The correction brings the total to 39. The original approval covers 40 hours, so the revised timesheet goes back for review.',
      },
      {
        label: 'Approve',
        title: '39 hours are ready to export.',
        body: 'A second person checks and approves the revised hours. The payroll team can now export 39 hours for Jamie, with each entry linked to the location where Jamie worked.',
      },
    ],
  },
  {
    slug: 'membase',
    name: 'Membase',
    audience: 'Membership teams',
    tagline: 'Member based? Think membase.',
    overview: 'Manage paid memberships, email marketing and events in one place, with a built-in CMS for your website.',
    preview: 'One ticket gets scanned twice. How many guests walked in?',
    introduction: 'A member renews by cheque, buys a ticket and arrives at a packed breakfast. At the door, a volunteer scans the same ticket twice.',
    credit: 'We’re building Membase with Cristian Urroz for chambers of commerce, associations and clubs.',
    team: 'Membase co-founder Cristian Urroz has served on a chamber board. Together, we’re building software that gives office staff and volunteers at the door the same guest list.',
    context: 'Membership applications, dues, directory listings and event registrations all draw on the same member record. Organizers can also find a guest by name if they leave their ticket at home.',
    outcome: 'Two scans. One guest.',
    takeaway: 'The second volunteer can confirm the original check-in without adding a second guest to the count.',
    story: 'Follow a member ticket',
    steps: [
      {
        label: 'Renewal',
        title: 'Put the cheque on file.',
        body: 'Office staff record Morgan’s renewal payment. The membership is current, so Morgan can buy a breakfast ticket at the member price.',
      },
      {
        label: 'First scan',
        title: 'Welcome Morgan in.',
        body: 'At the door, a volunteer scans the ticket. Morgan’s registration shows the check-in time. Attendance rises from 41 to 42.',
      },
      {
        label: 'Rescan',
        title: 'Catch a second scan.',
        body: 'Another volunteer scans the same ticket a minute later. Membase shows “Already checked in” and the original time. Attendance stays at 42.',
      },
    ],
  },
] as const;

export type Product = (typeof products)[number];
export const softwareEnquiry = '/contact?service=web-app-development';
