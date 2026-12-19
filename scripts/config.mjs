// Hoteller Azure har ejet, udviklet eller drevet (Property Week, 2015).
// key = TripAdvisor-nøgle (bruges af Xotelo). Sæt key: null hvis hotellet ikke kan findes.
export const CITIES = {
  hamburg: { name: 'Hamburg', location_key: 'g187331' },
  berlin:  { name: 'Berlin',  location_key: 'g187323' },
  mainz:   { name: 'Mainz',   location_key: 'g187393' },
  krefeld: { name: 'Krefeld', location_key: 'g187378' },
};

export const TRACKED = [
  { id: 'radisson-hh', city: 'hamburg', name: 'Radisson Blu Hotel, Hamburg', key: 'g187331-d201233',
    note: 'Købt 2007, solgt til Invesco 2009, købt tilbage 2015' },
  { id: 'elb-residence', city: 'hamburg', name: 'Hotel Elb Residence (nu HI Hotel International Hamburg)', key: 'g187331-d266703', lat: 53.5421, lon: 10.0279,
    note: 'Samme adresse: Billwerder Neuer Deich 14' },
  { id: 'hyatt-mz', city: 'mainz', name: 'Hyatt Regency Mainz', key: 'g187393-d199255' },
  { id: 'hilton-mz', city: 'mainz', name: 'Hilton Mainz', key: 'g187393-d199253' },
  { id: 'indigo-alex', city: 'berlin', name: 'Hotel Indigo Berlin – Alexanderplatz', key: null,
    lat: 52.5208, lon: 13.4158, note: 'Bernhard-Weiß-Str. 5 – ingen aktuel prisside fundet; kun markedet omkring vises' },
  { id: 'holidayinn-alex', city: 'berlin', name: 'Holiday Inn Centre Alexanderplatz (nu Premier Inn Berlin Alexanderplatz)', key: 'g187323-d3175711',
    note: 'Samme adresse: Theanolte-Bähnisch-Str. 2' },
  { id: 'one80', city: 'berlin', name: 'ONE80° Hostels Berlin (nu Generator Berlin Alexanderplatz)', key: 'g187323-d2630023',
    note: 'Samme adresse: Otto-Braun-Str. 65', type: 'Hostel' },
  { id: 'mercure-kr', city: 'krefeld', name: 'Mercure Tagungs- & Landhotel Krefeld', key: 'g187378-d260366' },
];

// Sammenligningssæt: nærmeste hoteller af samme type inden for RADIUS_KM.
export const COMPSET = { size: 8, radiusKm: 2.5, radiusKmSmallCity: 15, minReviews: 100, minReviewsSmallCity: 30 };

// Ankomstdatoer (dage frem) for 1 overnatning.
export const OFFSETS = [1, 7, 14, 30, 60, 90];
export const CURRENCY = 'EUR';
