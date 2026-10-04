import data from './discovery-data.json';

export const services = data.services;
export const destinations = data.destinations;
export type Destination = typeof destinations[number];

export function destinationFor(slug: string) {
  return destinations.find(destination => destination.slug === slug);
}
