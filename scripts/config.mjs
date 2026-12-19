// Hoteller der følges. key = TripAdvisor-nøgle (g…-d… fra hotellets TripAdvisor-URL), bruges af Xotelo.
export const CITIES = {
  manchester: { name: 'Manchester',                      location_key: 'g187069' },
  eastmids:   { name: 'East Midlands (Castle Donington)', location_key: 'g499575' },
  mainz:      { name: 'Mainz',                           location_key: 'g187393' },
  wiesbaden:  { name: 'Wiesbaden',                       location_key: 'g187346' },
  amsterdam:  { name: 'Amsterdam',                       location_key: 'g188590' },
  hamburg:    { name: 'Hamburg',                         location_key: 'g187331' },
  jersey:     { name: 'St Helier, Jersey',               location_key: 'g551613' },
};

export const TRACKED = [
  { id: 'hi-manchester', city: 'manchester', name: 'Holiday Inn Manchester – City Centre', key: 'g187069-d8625691',
    note: 'Antaget: City Centre (Piccadilly). Ret nøglen hvis det er et andet Holiday Inn i Manchester' },
  { id: 'radisson-ema', city: 'eastmids', name: 'Radisson Blu Hotel, East Midlands Airport', key: 'g499575-d2224374' },
  { id: 'hyatt-mz', city: 'mainz', name: 'Hyatt Regency Mainz', key: 'g187393-d199255' },
  { id: 'brunfels-mz', city: 'mainz', name: 'Brunfels Hotel Mainz (Hyatt Unbound Collection)', key: 'g187393-d28043397' },
  { id: 'radisson-wi', city: 'wiesbaden', name: 'Radisson Blu Schwarzer Bock Hotel, Wiesbaden', key: 'g187346-d192320' },
  { id: 'swissotel-ams', city: 'amsterdam', name: 'Swissôtel Amsterdam', key: 'g188590-d232502' },
  { id: 'international-hh', city: 'hamburg', name: 'Hotel International Hamburg', key: 'g187331-d266703',
    lat: 53.5421, lon: 10.0279, note: 'Billwerder Neuer Deich 14' },
  { id: 'liberty-wharf', city: 'jersey', name: 'Liberty Wharf Apartments', key: 'g551613-d1194542' },
];

// Sammenligningssæt: nærmeste steder af samme type inden for radius (mindre byer: større radius, færre anmeldelser).
export const COMPSET = { size: 8, radiusKm: 2.5, radiusKmSmallCity: 15, minReviews: 100, minReviewsSmallCity: 30 };

// Ankomstdatoer (dage frem) for 1 overnatning.
export const OFFSETS = [1, 7, 14, 30, 60, 90];
export const CURRENCY = 'EUR';
