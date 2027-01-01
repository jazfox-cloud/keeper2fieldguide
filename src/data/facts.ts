import type { FactRecord } from '../config/schema.ts';

const verified = '2026-09-01';
const version = 'Pre-release';

// Keep the shared evidence unchanged; only Gameplay uses a released-build testing caveat.
const combatFortifications: FactRecord = {
  id: 'fact:combat-fortifications', label: 'Fortifications and undead-army combat',
  value: 'Confirmed at a high level', required: true, sourceIds: ['developer-page', 'steam-store'],
  evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true,
  editorialJudgment: false, consumers: ['home'],
  boundary: 'Exact mechanics, recipes, and progression remain unverified before release.',
};

export const facts: FactRecord[] = [
  { id: 'fact:release-date', label: 'Release date', value: 'September 22, 2026 (released)', required: true, sourceIds: ['official-site', 'steam-store', 'steam-news'], evidenceClass: 'OFFICIAL', gameVersion: 'Released', lastVerified: '2026-10-09', publicAllowed: true, editorialJudgment: false, consumers: ['home', 'release-date', 'platforms'] },
  { id: 'fact:developer', label: 'Developer', value: 'Lazy Bear Games', required: true, sourceIds: ['developer-page', 'steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home'] },
  { id: 'fact:publisher', label: 'Publisher', value: 'tinyBuild', required: true, sourceIds: ['official-site', 'steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home'] },
  { id: 'fact:steam-price-base', label: 'Steam US base price snapshot', value: '$24.99 USD', required: true, sourceIds: ['steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'release-date'], boundary: 'Dated US Steam snapshot; regional and store prices may differ.' },
  { id: 'fact:steam-price-preorder', label: 'Steam US pre-order price snapshot', value: '$19.99 USD (20% off)', required: true, sourceIds: ['steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['release-date'], boundary: 'Dated promotional snapshot; verify again before purchase.' },
  { id: 'fact:platforms', label: 'Confirmed official destinations', value: ['Windows PC (Steam)', 'PlayStation 5', 'Xbox', 'Nintendo Switch', 'Nintendo Switch 2'], required: true, sourceIds: ['official-site', 'steam-store', 'playstation-store', 'xbox-store', 'switch-store', 'switch-2-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'platforms', 'release-date'] },
  { id: 'fact:player-mode', label: 'Current player mode', value: 'Single-player / one player', required: true, sourceIds: ['steam-store', 'playstation-store', 'switch-store', 'switch-2-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'multiplayer', 'gameplay', 'platforms'], boundary: 'No verified co-op mode is claimed by the checked official storefronts.' },
  { id: 'fact:multiplayer-released', label: 'Play in the same graveyard?', value: 'No co-op mode is listed', required: true,
    sourceIds: ['multiplayer-steam'], evidenceClass: 'OFFICIAL', gameVersion: 'After release', lastVerified: '2026-12-31',
    publicAllowed: true, editorialJudgment: false, consumers: ['multiplayer'],
    boundary: 'Family Sharing gives eligible accounts access to a game; it does not add a second player to a save.' },
  { id: 'fact:pc-os', label: 'PC operating system', value: 'Windows 10 x64', required: true, sourceIds: ['steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'system-requirements'] },
  { id: 'fact:pc-ram', label: 'PC memory', value: '4 GB minimum / 8 GB recommended', required: true, sourceIds: ['steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['system-requirements'] },
  { id: 'fact:pc-directx', label: 'DirectX', value: 'Version 12', required: true, sourceIds: ['steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['system-requirements'] },
  { id: 'fact:pc-storage', label: 'Storage', value: '2 GB available space', required: true, sourceIds: ['steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'system-requirements'] },
  { id: 'fact:graveyard-management', label: 'Graveyard management', value: 'Confirmed', required: true, sourceIds: ['developer-page', 'steam-store'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'gameplay'] },
  { id: 'fact:zombie-automation', label: 'Zombie-powered production and automation', value: 'Confirmed', required: true, sourceIds: ['developer-page', 'steam-store', 'steam-news'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'gameplay'] },
  { id: 'fact:town-restoration', label: 'Town restoration', value: 'Confirmed', required: true, sourceIds: ['developer-page', 'steam-store', 'steam-news'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['home', 'gameplay'] },
  combatFortifications,
  {
    ...combatFortifications,
    id: 'fact:combat-fortifications-gameplay',
    consumers: ['gameplay'],
    boundary: 'This guide has not tested the exact mechanics, recipes, or progression in a released build.',
  },
  { id: 'fact:three-d', label: '3D presentation', value: 'Confirmed', required: true, sourceIds: ['steam-news', 'official-trailer'], evidenceClass: 'OFFICIAL', gameVersion: version, lastVerified: verified, publicAllowed: true, editorialJudgment: false, consumers: ['gameplay'] },
];

export function factsFor(routeId: string) {
  return facts.filter((fact) => fact.publicAllowed && fact.consumers.includes(routeId));
}
