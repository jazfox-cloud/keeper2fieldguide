import type { MediaRecord } from '../config/schema.ts';

export interface PageSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PageTable {
  caption: string;
  headers: string[];
  rows: { cells: string[]; sourceIds: string[] }[];
}

export interface PageDefinition {
  heading: string;
  verified?: { date: string; version: string };
  answer: string;
  summary: string;
  factIds: string[];
  mediaIds?: MediaRecord['id'][];
  table?: PageTable;
  sections: PageSection[];
  faqs: { question: string; answer: string }[];
  sourceIds: string[];
  related: { label: string; href: string }[];
}

export const pageContent: Record<string, PageDefinition> = {
  'release-date': {
    heading: 'Graveyard Keeper 2 Release Date and Price History',
    answer: 'Graveyard Keeper 2 was released on September 22, 2026, as confirmed by the developer’s official launch announcement.',
    summary: 'Steam showed a US$24.99 purchase price when checked October 9, 2026. The US$19.99 pre-order price (20% off) was a historical September 1 snapshot, not a current offer. Prices and promotions vary by region and store.',
    factIds: ['fact:release-date', 'fact:steam-price-base', 'fact:steam-price-preorder', 'fact:platforms'],
    table: {
      caption: 'Dated official store observations; historical snapshots are not current offers',
      headers: ['Store', 'Status at check', 'Price snapshot', 'Checked'],
      rows: [
        { cells: ['Steam (US)', 'Released; purchase available', 'US$24.99 current check; US$19.99 pre-order was historical', '2026-10-09'], sourceIds: ['steam-store'] },
        { cells: ['PlayStation Store', 'Historical listing snapshot', 'Check current regional store', '2026-09-01'], sourceIds: ['playstation-store'] },
        { cells: ['Xbox Store', 'Historical listing snapshot', 'Check current regional store', '2026-09-01'], sourceIds: ['xbox-store'] },
        { cells: ['Nintendo Switch', 'Historical listing snapshot', 'Check current regional store', '2026-09-01'], sourceIds: ['switch-store'] },
        { cells: ['Nintendo Switch 2', 'Historical listing snapshot', 'Check current regional store', '2026-09-01'], sourceIds: ['switch-2-store'] },
      ],
    },
    sections: [
      { heading: 'What the dated price means', paragraphs: ['The Steam figures are a US-dollar snapshot, not an evergreen global price. Open the official store for your region before purchasing.'], bullets: ['Currency, taxes, and platform pricing can differ.', 'The 20% Steam promotion is time-sensitive.', 'The historical pre-order snapshot is not an active purchase offer.'] },
      { heading: 'Launch status and evidence boundary', paragraphs: ['The developer announced the game was out on September 22, 2026. Current purchase prices require a regional store check; release confirmation alone does not validate recipes, quests, maps, or progression guides.'] },
    ],
    faqs: [
      { question: 'When did Graveyard Keeper 2 come out?', answer: 'The game was released on September 22, 2026.' },
      { question: 'How much does Graveyard Keeper 2 cost?', answer: 'Steam listed US$24.99 when checked October 9, 2026. The US$19.99 pre-order price was a September 1 historical snapshot, not a current promotion. Check your regional store.' },
      { question: 'Is the pre-order price permanent?', answer: 'No. The US$19.99 offer was a historical pre-order snapshot from September 1, 2026 and is not a current promotion.' },
    ],
    sourceIds: ['official-site', 'steam-store', 'steam-news', 'playstation-store', 'xbox-store', 'switch-store', 'switch-2-store'],
    related: [{ label: 'See every confirmed platform', href: '/platforms/' }, { label: 'Compare PC requirements', href: '/system-requirements/' }, { label: 'Check multiplayer status', href: '/multiplayer/' }],
  },
  'system-requirements': {
    heading: 'Graveyard Keeper 2 PC System Requirements',
    answer: 'The official Steam listing requires 64-bit Windows 10, DirectX 12, and 2 GB of available storage.',
    summary: 'Steam currently lists 4 GB RAM at minimum and 8 GB RAM as recommended. Compare every component below, then recheck Steam for any subsequent requirements changes.',
    factIds: ['fact:pc-os', 'fact:pc-ram', 'fact:pc-directx', 'fact:pc-storage'],
    table: {
      caption: 'Official Windows PC requirements from Steam',
      headers: ['Component', 'Minimum', 'Recommended'],
      rows: [
        { cells: ['Operating system', 'Windows 10 x64', 'Windows 10 x64'], sourceIds: ['steam-store'] },
        { cells: ['Memory', '4 GB RAM', '8 GB RAM'], sourceIds: ['steam-store'] },
        { cells: ['DirectX', 'Version 12', 'Version 12'], sourceIds: ['steam-store'] },
        { cells: ['Storage', '2 GB available space', '2 GB available space'], sourceIds: ['steam-store'] },
      ],
    },
    sections: [
      { heading: 'How to compare your PC', paragraphs: ['Check the Windows edition and architecture, installed RAM, graphics hardware, and available storage rather than comparing only one number. Steam is the source of record for the current Windows requirements.'] },
      { heading: 'What is not confirmed here', paragraphs: ['The checked official sources do not establish a Mac or Linux release, nor do they provide enough verified detail here for a performance promise on a particular laptop or handheld. We will not replace missing official data with a third-party estimate.'] },
    ],
    faqs: [
      { question: 'How much storage does Graveyard Keeper 2 need?', answer: 'Steam currently lists 2 GB of available space.' },
      { question: 'How much RAM is required?', answer: 'Steam lists 4 GB RAM minimum and 8 GB RAM recommended.' },
      { question: 'Is a Mac or Linux version confirmed?', answer: 'Not by the official sources used for this page as of September 1, 2026.' },
    ],
    sourceIds: ['steam-store'],
    related: [{ label: 'Check release and pricing', href: '/release-date/' }, { label: 'See confirmed platforms', href: '/platforms/' }, { label: 'Review confirmed gameplay', href: '/gameplay/' }],
  },
  platforms: {
    heading: 'Graveyard Keeper 2 Platforms',
    answer: 'Official destinations currently exist for Windows PC via Steam, PlayStation 5, Xbox, Nintendo Switch, and Nintendo Switch 2.',
    summary: 'Each platform below links to its official store or platform-holder record. The presence of a store page does not support unsourced performance, cross-save, or feature-comparison claims.',
    factIds: ['fact:release-date', 'fact:platforms', 'fact:player-mode'],
    table: {
      caption: 'Currently confirmed official destinations',
      headers: ['Platform', 'Official destination', 'Player field', 'Checked'],
      rows: [
        { cells: ['Windows PC', 'Steam', 'Single-player', '2026-09-01'], sourceIds: ['steam-store'] },
        { cells: ['PlayStation 5', 'PlayStation Store', '1 player', '2026-09-01'], sourceIds: ['playstation-store'] },
        { cells: ['Xbox', 'Xbox Store', 'See current official listing', '2026-09-01'], sourceIds: ['xbox-store'] },
        { cells: ['Nintendo Switch', 'Nintendo eShop page', 'Single system (1)', '2026-09-01'], sourceIds: ['switch-store'] },
        { cells: ['Nintendo Switch 2', 'Nintendo eShop page', 'Single system (1)', '2026-09-01'], sourceIds: ['switch-2-store'] },
      ],
    },
    sections: [
      { heading: 'Choosing a store', paragraphs: ['Use the official destination for the hardware and region you intend to play on. This guide does not claim that one platform runs better than another because no first-hand cross-platform test is available.'] },
      { heading: 'Still unknown', paragraphs: ['Mac and Linux availability, cross-save, and cross-platform performance comparisons remain unverified in the evidence used here. These are not negative claims; they are explicit evidence gaps.'] },
    ],
    faqs: [
      { question: 'Is Graveyard Keeper 2 coming to PS5?', answer: 'Yes. An official PlayStation Store concept page is live for the game.' },
      { question: 'Is it coming to Nintendo Switch 2?', answer: 'Yes. Nintendo has an official Switch 2 store listing.' },
      { question: 'Is a Mac version confirmed?', answer: 'Not by the official records used for this page as of September 1, 2026.' },
    ],
    sourceIds: ['official-site', 'steam-store', 'playstation-store', 'xbox-store', 'switch-store', 'switch-2-store'],
    related: [{ label: 'Check the release date', href: '/release-date/' }, { label: 'Compare Windows requirements', href: '/system-requirements/' }, { label: 'Read the multiplayer answer', href: '/multiplayer/' }, { label: 'Review gameplay', href: '/gameplay/' }],
  },
  multiplayer: {
    heading: 'Is Graveyard Keeper 2 Multiplayer?',
    verified: { date: '2026-12-31', version: 'After release · storefront check' },
    answer: 'No co-op mode is listed for Graveyard Keeper 2. If you want to tend the same graveyard together, the released game is listed for one player, not two.',
    summary: 'Steam shows a September 22, 2026 release and lists Single-player, Steam Cloud and Family Sharing. Those labels answer three different questions: who can play in a session, how saves sync, and who can use a copy.',
    factIds: ['fact:multiplayer-released'],
    table: {
      caption: 'Player-count labels by platform',
      headers: ['Platform', 'Store label', 'What it tells you'],
      rows: [
        { cells: ['Steam', 'Single-player', 'One player per session. Family Sharing is a separate feature.'], sourceIds: ['multiplayer-steam'] },
        { cells: ['PlayStation 5', '1 player', 'The Swiss store lists one player, not a second couch player.'], sourceIds: ['multiplayer-ps5'] },
        { cells: ['Xbox', 'Single player', 'The Xbox listing puts this under capabilities.'], sourceIds: ['multiplayer-xbox'] },
        { cells: ['Nintendo Switch', 'Single system (1)', 'One player on the same console.'], sourceIds: ['multiplayer-switch'] },
        { cells: ['Nintendo Switch 2', 'Single system (1)', 'The Switch 2 edition also lists one player on the console.'], sourceIds: ['multiplayer-switch2'] },
      ],
    },
    sections: [
      { heading: 'Can two people in a Steam Family play tonight?', paragraphs: [
        'Suppose two people in the same Steam Family each want to start a graveyard on their own account. Look at how many copies of this game are available in the family library:',
      ], bullets: [
        'One eligible copy: take turns. While one person uses it, the other cannot start the same game with that copy. Each keeps their own progress.',
        'Two available copies: both people can play at the same time, each in a separate single-player save. Neither player joins the other’s graveyard.',
      ] },
      { heading: 'What to check before inviting a friend', paragraphs: [
        'For shared play, look for a co-op or multiplayer feature on the game’s store page. Family Sharing describes library access; Steam Cloud syncs saves. Neither is a multiplayer invitation.',
        'For playing separately, check whether this title appears in your own Steam Family library. Its store badge does not establish that a particular account is eligible. These Steam rules do not establish sharing or cross-play between consoles.',
      ] },
    ],
    faqs: [
      { question: 'Can we use two controllers on the same screen?', answer: 'The checked storefronts do not list couch co-op or split-screen. A second controller is not evidence of a second player slot.' },
      { question: 'Does Steam Cloud give two people a shared world?', answer: 'No. It syncs saved data; it does not create a live session for a second player.' },
      { question: 'Was multiplayer tested in the game?', answer: 'No. This guide compares official player-count and feature fields with Valve’s sharing rules. It is not a hands-on test or a prediction about future updates.' },
    ],
    sourceIds: ['multiplayer-steam', 'multiplayer-families', 'multiplayer-valve', 'multiplayer-ps5', 'multiplayer-xbox', 'multiplayer-switch', 'multiplayer-switch2'],
    related: [{ label: 'See every platform', href: '/platforms/' }, { label: 'Review confirmed gameplay', href: '/gameplay/' }, { label: 'Check release details', href: '/release-date/' }, { label: 'Return to the field guide', href: '/' }],
  },
  gameplay: {
    heading: 'Confirmed Graveyard Keeper 2 Gameplay Features',
    answer: 'Official sources confirm graveyard management, zombie-powered production, Town restoration, and fortifications with undead-army combat.',
    summary: 'The sequel expands the management loop into a 3D presentation. This page summarizes official descriptions checked on September 1, 2026; it is not a hands-on walkthrough. The pre-release evidence label refers to that source check, not the current release status. Exact recipes, progression routes, quest steps, and optimal strategies have not been verified for this guide.',
    factIds: ['fact:graveyard-management', 'fact:zombie-automation', 'fact:town-restoration', 'fact:combat-fortifications-gameplay', 'fact:three-d', 'fact:player-mode'],
    mediaIds: ['media:automation'],
    table: {
      caption: 'Confirmed systems and present evidence boundaries',
      headers: ['System', 'Officially confirmed', 'Still unverified'],
      rows: [
        { cells: ['Graveyard management', 'Yes', 'Exact progression and optimization'], sourceIds: ['developer-page', 'steam-store'] },
        { cells: ['Zombie production and automation', 'Yes', 'Exact worker rules, recipes, and layouts'], sourceIds: ['developer-page', 'steam-store', 'steam-news'] },
        { cells: ['Town restoration', 'Yes', 'Full restoration order and rewards'], sourceIds: ['developer-page', 'steam-store', 'steam-news'] },
        { cells: ['Fortifications and undead-army combat', 'Yes, at a high level', 'Exact combat systems and best strategies'], sourceIds: ['developer-page', 'steam-store'] },
        { cells: ['3D presentation', 'Yes', 'Released-build performance comparison'], sourceIds: ['steam-news', 'official-trailer'] },
      ],
    },
    sections: [
      { heading: 'Management and automation', paragraphs: ['Graveyard work remains a central system, while zombie workers support production and automation. Official descriptions establish those pillars but do not yet support a complete worker-placement or production-chain guide.'] },
      { heading: 'The Town and its defenses', paragraphs: ['Official material describes restoring the Town, building fortifications, and using an undead army in combat. These descriptions establish the features, but this guide has not tested their rules in a released build.'] },
      { heading: 'What you can use this overview for', paragraphs: ['Use the table to see which activities the official descriptions include and which details this guide has not verified. For a play-with-friends decision, follow the multiplayer answer below; for hardware or store availability, follow the platform page. This overview does not provide recipes, quest solutions, maps, NPC schedules, or tested build recommendations.'] },
    ],
    faqs: [
      { question: 'Does Graveyard Keeper 2 have zombie workers?', answer: 'Yes. Official sources describe zombie-powered production and automation.' },
      { question: 'Is the sequel 3D?', answer: 'Official news and trailer material confirm a 3D presentation.' },
      { question: 'Are complete recipes and walkthroughs available here?', answer: 'No. This page is a feature overview, not a recipe or walkthrough guide. Those details have not been tested for this site.' },
    ],
    sourceIds: ['official-media-kit', 'developer-page', 'steam-store', 'steam-news', 'official-trailer'],
    related: [{ label: 'Read the multiplayer answer', href: '/multiplayer/' }, { label: 'See confirmed platforms', href: '/platforms/' }, { label: 'Check release details', href: '/release-date/' }],
  },
};
