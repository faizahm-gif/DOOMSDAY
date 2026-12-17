export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/what-is-doomsday', label: 'What Is Doomsday?' },
  { to: '/scenarios', label: 'Scenarios' },
  { to: '/history', label: 'History' },
  { to: '/science', label: 'Science' },
  { to: '/preparedness', label: 'Preparedness' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About' },
];

/** Highlighted navigation item (design.md §3 "special highlight"). */
export const SEARCH_LINK = { to: '/search', label: 'Search' };

/** Category slug → page copy. Article lists themselves come from the API. */
export const SECTIONS = {
  'what-is-doomsday': { kicker: 'Foundations', title: 'What Is Doomsday?', lead: 'Where the word comes from, how traditions and cultures use it, and what separates a global catastrophe from the end of everything.' },
  scenarios: { kicker: 'Risk Library', title: 'Possible Doomsday Scenarios', lead: 'Each scenario follows the same structure and is labelled by how well the evidence supports it.' },
  history: { kicker: 'Records', title: 'Historical Events and Predictions', lead: 'People have predicted the end of the world many times. Here is what was claimed, what happened, and what did not.' },
  science: { kicker: 'Method', title: 'Science and Research', lead: 'How researchers study global catastrophic risks, and how to read probability, uncertainty and impact.' },
  preparedness: { kicker: 'Practical', title: 'Survival and Preparedness', lead: 'Calm, general guidance that helps in everyday emergencies of every size.' },
};

/** How well supported a topic is. Keys match articles.evidence_level in the database. */
export const EVIDENCE = {
  'well-supported': { label: 'Well supported', tone: 'confirmed', text: 'Backed by strong, repeated evidence, though timing and severity may still be uncertain.' },
  uncertain: { label: 'Uncertain / debated', tone: 'teased', text: 'Experts disagree, or the evidence is limited. Claims are labelled as hypotheses.' },
  speculative: { label: 'Speculative', tone: 'unconfirmed', text: 'Little or no evidence. Mentioned to explain why it is not treated as a real risk.' },
  historical: { label: 'Historical', tone: 'cont-adaptation', text: 'Describes past events, beliefs or word origins.' },
  guidance: { label: 'Guidance', tone: 'cont-cinematic', text: 'General practical advice, not medical or legal instruction.' },
};

/** Interview quote — not a song lyric. Verified against the published interview (David Ma, 2009). */
export const MF_DOOM_QUOTE = {
  text: 'The character himself, DOOM, will always have the mask.',
  url: 'https://passionweiss.com/2019/01/09/mf-doom-interview',
};

export const REFERENCE_ORGANIZATIONS = [
  { name: 'Planetary Defense', publisher: 'NASA', topic: 'Asteroid and comet impacts', url: 'https://www.nasa.gov/planetarydefense/' },
  { name: 'Volcano Hazards Program', publisher: 'US Geological Survey', topic: 'Volcanoes and supereruptions', url: 'https://www.usgs.gov/programs/VHP' },
  { name: 'Space Weather Prediction Center', publisher: 'NOAA', topic: 'Solar storms', url: 'https://www.swpc.noaa.gov/' },
  { name: 'Sixth Assessment Report', publisher: 'IPCC', topic: 'Climate change', url: 'https://www.ipcc.ch/report/ar6/syr/' },
  { name: 'Disease Outbreak News', publisher: 'World Health Organization', topic: 'Pandemics and outbreaks', url: 'https://www.who.int/emergencies/disease-outbreak-news' },
  { name: 'Status of World Nuclear Forces', publisher: 'Federation of American Scientists', topic: 'Nuclear arsenals', url: 'https://fas.org/initiatives/status-world-nuclear-forces/' },
  { name: 'AI Risk Management Framework', publisher: 'NIST', topic: 'Artificial intelligence', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
  { name: 'Doomsday Clock', publisher: 'Bulletin of the Atomic Scientists', topic: 'Expert risk communication', url: 'https://thebulletin.org/doomsday-clock/' },
  { name: 'Centre for the Study of Existential Risk', publisher: 'University of Cambridge', topic: 'Existential risk research', url: 'https://www.cser.ac.uk/' },
  { name: 'Build a Kit / Make a Plan', publisher: 'Ready.gov (FEMA)', topic: 'Preparedness', url: 'https://www.ready.gov/' },
];

export const PROJECT_DISCLAIMER =
  'This is an informational project. It is not an emergency-response service and does not offer guaranteed predictions. In an emergency, contact your local emergency services.';

export const THEME_NOTE =
  'The visual theme is inspired by Marvel’s Doctor Doom. This is an independent, fan-made project and is not affiliated with Marvel; related names and intellectual property belong to their respective owners.';

export const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
