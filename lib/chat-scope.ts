// What a chat is about: a whole sector, or one business group of it. The chat's name doubles as
// the key its history is saved under, so each group keeps its own conversation.
import { sectorLabel } from './portfolio';

const SEPARATOR = ' › ';

/** Heading for companies the sector note does not place in a business group. */
export const NO_GROUP = 'Not in a group yet';

export const chatScope = (sector: string, group: string) => `${sector}${SEPARATOR}${group}`;

export function parseChatScope(key: string): { sector: string; group?: string } {
    const i = key.indexOf(SEPARATOR);
    return i < 0 ? { sector: key } : { sector: key.slice(0, i), group: key.slice(i + SEPARATOR.length) };
}

/** The chat's name as shown on the site: the group's own name, or the sector's. */
export function chatScopeLabel(key: string): string {
    const { sector, group } = parseChatScope(key);
    if (!group) return sectorLabel(sector);
    return group === NO_GROUP ? `${sectorLabel(sector)}: ${group.toLowerCase()}` : group;
}
