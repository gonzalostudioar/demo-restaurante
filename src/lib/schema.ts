/** JSON-LD schema.org/Restaurant armado desde site.ts (se pasa a Base vía la prop `schema`). */
import { site } from '../config/site';

export function restaurantSchema(opts: { image?: string; menuUrl?: string } = {}) {
  const dayMap: Record<string, string> = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' };
  const specs = site.schedule.flatMap((s) =>
    s.spec ? s.spec.open.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: s.spec!.d.map((d) => `https://schema.org/${dayMap[d]}`), opens, closes })) : []
  );
  const openingHours = site.schedule.flatMap((s) => (s.spec ? s.spec.open.map(([o, c]) => `${s.spec!.d.join(',')} ${o}-${c}`) : []));
  return {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    name: site.name,
    description: site.description,
    url: site.url,
    image: opts.image,
    telephone: site.contact.phone,
    email: site.contact.email,
    servesCuisine: site.cuisine,
    priceRange: site.priceRange,
    acceptsReservations: true,
    hasMenu: opts.menuUrl ?? `${site.url}/carta`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.street,
      addressLocality: site.contact.city,
      addressRegion: site.contact.region,
      postalCode: site.contact.postalCode,
      addressCountry: 'AR',
    },
    openingHours,
    openingHoursSpecification: specs,
  };
}
