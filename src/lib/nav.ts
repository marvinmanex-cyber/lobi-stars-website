// Main navigation, used by the header (desktop + mobile menu) and the search
// page's list of site pages.
// external: opens in a new tab.
import { clubValues, communityContent, clubDocuments } from './club';

export type NavLink = { label: string; href: string; description?: string; external?: boolean };
/** highlight: shown as a green pill button with a small food icon (MatchDay Kitchen). mobileOnly: in the phone menu, not the desktop bar. */
export type NavItem = NavLink & { children?: NavLink[]; highlight?: boolean; mobileOnly?: boolean };

// Values, Community and Transparency only appear once they have content.
const community = await communityContent();
export const optionalClub: NavLink[] = [
  ...(clubValues.ready ? [{ label: 'Values', href: '/club/values', description: 'Our mission and values' }] : []),
  ...(community.ready ? [{ label: 'Community', href: '/club/community', description: 'Community projects, clinics and charity work' }] : []),
  ...(clubDocuments.length ? [{ label: 'Transparency', href: '/club/transparency', description: 'Annual reports and official statements' }] : []),
];

export const MAIN_NAV: NavItem[] = [
  { label: 'News', href: '/news', description: 'The latest club news' },
  {
    label: 'Matches', href: '/fixtures/',
    children: [
      { label: 'Fixtures', href: '/fixtures/', description: 'Upcoming First Team matches' },
      { label: 'Results', href: '/results', description: 'Recent First Team results' },
      { label: 'Table', href: '/table', description: 'The league table' },
      { label: 'Stats', href: '/stats', description: 'Top scorers, assists, clean sheets and team record' },
      { label: 'Watch Live', href: '/watch', description: 'Live streams and full match replays of home games' },
      { label: 'Match Commentary', href: '/commentary', description: 'Lobi Stars FC Live: listen live to every match' },
      { label: 'Man of the Match', href: '/man-of-the-match', description: 'Vote for the Man of the Match at home games' },
      { label: 'Predict & Win', href: '/predict-and-win', description: 'Predict the exact score of home games for free to win ₦10,000' },
      { label: 'Fan Awards', href: '/awards', description: 'Vote for Goal of the Month, Player of the Month and Player of the Season' },
    ],
  },
  { label: 'MatchDay Kitchen', href: 'https://matchdaykitchen.com.ng/kitchen/?from=lobistars', description: 'Order food and drinks to your seat at McCarthy Stadium', highlight: true },
  { label: 'Squad', href: '/squad', description: 'The First Team squad' },
  {
    // Everything for a visit to McCarthy Stadium on match day.
    label: 'Tickets', href: '/tickets',
    children: [
      { label: 'Buy Match Tickets', href: '/tickets', description: 'Tickets for every Lobi Stars home match' },
      { label: 'Hospitality', href: '/hospitality', description: 'Matchday hospitality for businesses and groups' },
      { label: 'Matchday Programme', href: '/programme', description: 'Read the matchday programme free' },
    ],
  },
  { label: 'Shop', href: '/shop', description: 'Official club merchandise' },
  {
    // Desktop bar (7 Dec 2026): News, Matches, MatchDay Kitchen, Squad, Tickets, Shop, Club. Video and Membership live here.
    label: 'Club', href: '/club',
    children: [
      { label: 'Membership', href: '/membership', description: 'Join as an official member' },
      { label: 'Video', href: '/video', description: 'Press conferences, training and highlights' },
      { label: 'History', href: '/club/history', description: 'The story of Lobi Stars FC' },
      { label: 'Honours', href: '/club/honours', description: 'Trophies and titles' },
      { label: 'Stadium', href: '/club/stadium', description: 'McCarthy Stadium, Makurdi' },
      { label: 'Partners', href: '/partners', description: 'Our sponsors and partnership enquiries' },
      { label: 'Fan Clubs', href: '/club/fan-clubs', description: 'Supporters clubs' },
      { label: 'Press Room (Media)', href: '/media', description: 'For journalists: press releases, accreditation and interviews' },
      { label: 'Media Accreditation', href: '/media/accreditation', description: 'Journalists: apply to cover a home match' },
      ...optionalClub,
    ],
  },
  // Help: in the phone menu and the footer only.
  { label: 'Help', href: '/help', description: 'Help and contact details', mobileOnly: true },
];

// Other public pages that search should know about.
export const EXTRA_PAGES: NavLink[] = [
  { label: 'Contact', href: '/contact', description: 'Address, phone, email and contact form' },
  { label: 'Newsletter', href: '/newsletter', description: 'Sign up for the free Lobi Stars Weekly Newsletter' },
  { label: 'Gallery', href: '/gallery', description: 'Photos from matchdays and club events' },
  { label: 'Media', href: '/media', description: 'For journalists: match accreditation, press releases and interview requests' },
  { label: 'Media accreditation', href: '/media/accreditation', description: 'Request media accreditation for a Lobi Stars home match' },
  { label: 'Press releases', href: '/media/press-releases', description: 'Official Lobi Stars FC press releases and statements' },
  { label: 'Interview requests', href: '/media/interview-request', description: 'Request an interview with a player, coach or official' },
  { label: 'About the Club', href: '/club', description: 'About Lobi Stars FC' },
  { label: 'Privacy Policy', href: '/privacy', description: 'How we use your data' },
  { label: 'Terms of Use', href: '/terms', description: 'Website terms' },
  { label: 'Accessibility', href: '/accessibility', description: 'How the website works for everyone, and how to report a problem' },
];
