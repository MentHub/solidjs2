export const openMap = (q: { lat: string; lon: string; address: string }) => {
  const url = mapUrl(q);

  window.open(url, '_blank', 'noopener');
};

const mapUrl = ({
  lat,
  lon,
  address,
}: {
  lat: string;
  lon: string;
  address: string;
}) => {
  const aMaps = 'http://maps.apple.com/';
  const gMaps = 'https://www.google.com/maps/search/?api=1';

  const ll = `${lat},${lon}`;
  const q = encodeURIComponent(address || '');

  if (__IOS__) {
    return `${aMaps}?ll=${ll}&q=${q}`;
  }

  return `${gMaps}&query=${ll || q}`;
};
