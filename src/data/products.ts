export const products = [
  {
    slug: 'allison-health',
    name: 'Allison Health',
    audience: 'Outpatient clinics',
    tagline: 'Less admin. More time for patients.',
    overview: 'Give your clinic one place to manage patient intake, scheduling, referrals and billing.',
    preview: 'After the appointment ends, who follows up on the referral?',
    introduction: 'A clinician has signed the visit note. The referring office still needs a report, and the patient is waiting for a call.',
    credit: 'Chris Bishop and cardiac nurse practitioner Allison Bishop are building Allison Health for outpatient clinics in Ontario.',
    team: 'Allison Bishop, a cardiac nurse practitioner, co-founded Allison Health with Chris Bishop. Allison leads the company as CEO. Chris leads development as CTO.',
    context: 'A clinic can start with the parts it needs, from intake forms and scheduling to video visits, patient records, referrals and billing review.',
    outcome: 'A signed note ends the visit. Two people still need to hear from the clinic.',
    takeaway: 'Keeping the report and the call separate lets the next person on shift see exactly what remains open.',
    story: 'Follow a referral',
    steps: [
      {
        label: 'Visit',
        title: 'Link the visit to a referral.',
        body: 'A clinician opens Jamie’s referral and links today’s consultation. The team can see the visit and the original request together.',
      },
      {
        label: 'Report',
        title: 'Sign the note. Keep the referral open.',
        body: 'After the visit, Sam at the front desk sends the report back to the referring office and records the time. The call to Jamie is still due.',
      },
      {
        label: 'Follow-up',
        title: 'Record the call.',
        body: 'Sam calls Jamie, logs the follow-up and closes the referral. Anyone picking up the record can see when both tasks were completed.',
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
    credit: 'Chris Bishop and Cristian Urroz, who has served on a chamber board, are building Membase for chambers of commerce, associations and clubs.',
    team: 'Cristian Urroz brings experience in design and serving on a chamber board. He and Chris Bishop co-founded Membase to connect the work of the office with the people running events.',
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
