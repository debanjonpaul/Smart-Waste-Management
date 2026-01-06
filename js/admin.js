// Dummy bin data for Dhaka
const binData = [
    { id: 1, location: "Gulshan", level: 80, lastUpdated: "2025-05-02" },
    { id: 2, location: "Dhanmondi", level: 55, lastUpdated: "2025-05-02" },
    { id: 3, location: "Mirpur", level: 30, lastUpdated: "2025-05-01" }
  ];
  
  // Fill table
  const tableBody = document.getElementById("binTable");
  binData.forEach(bin => {
    const row = `<tr><td>${bin.id}</td><td>${bin.location}</td><td>${bin.level}%</td><td>${bin.lastUpdated}</td></tr>`;
    tableBody.innerHTML += row;
  });
  
  // Render chart
  const ctx = document.getElementById('wasteChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: binData.map(b => b.location),
      datasets: [{
        label: 'Fill Level (%)',
        data: binData.map(b => b.level),
        backgroundColor: 'rgba(0, 123, 255, 0.6)'
      }]
    }
  });
  
  // Map
  const map = L.map('map').setView([23.8103, 90.4125], 11);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  
  binData.forEach(bin => {
    const marker = L.marker([23.81 + Math.random() * 0.05, 90.41 + Math.random() * 0.05]).addTo(map);
    marker.bindPopup(`<b>Bin ${bin.id}</b><br>${bin.location}<br>Level: ${bin.level}%`);
  });
  