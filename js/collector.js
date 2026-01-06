const routeMap = L.map('routeMap').setView([23.8103, 90.4125], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(routeMap);

const routeBins = [
  { id: 1, location: "Gulshan", coords: [23.8103, 90.4125] },
  { id: 2, location: "Banani", coords: [23.7994, 90.4130] },
  { id: 3, location: "Mohakhali", coords: [23.7772, 90.4000] }
];

const latlngs = [];
routeBins.forEach(bin => {
  L.marker(bin.coords).addTo(routeMap).bindPopup(`<b>Bin ${bin.id}</b><br>${bin.location}`);
  latlngs.push(bin.coords);
});

L.polyline(latlngs, { color: 'blue' }).addTo(routeMap);
