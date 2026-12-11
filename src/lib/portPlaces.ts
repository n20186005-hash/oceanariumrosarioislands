import places from './port-places.json';

import cartagenaVisits from './cartagena-visits.json';

export const portPlaces = { ...places, ...cartagenaVisits };
export type PortSlug = keyof typeof portPlaces;
export function isPortSlug(slug: string): slug is PortSlug {
  return Object.prototype.hasOwnProperty.call(portPlaces, slug);
}
