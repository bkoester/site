// Live pages served from the EC2 host. Each sits behind Cloudflare Access, so visitors
// without a login see a sign-in page; the card says so.
export const livePages = [
  { name: 'Michigan deer harvest, day by day', url: 'https://deer.benkoester.com',
    blurb: 'Deer and turkey harvest reported to the Michigan DNR, by day, week and month, statewide or by county. Built from hourly snapshots of the DNR’s running season totals, since the DNR keeps no day-by-day history.' }
];
