let donations = [];
let map;

// Pre-loaded sample donations
function loadSampleDonations() {
  donations = [
    { company: "Taj Palace Hotel", type: "fresh", amount: 45, location: "Colaba", lat: 18.92, lng: 72.83 },
    { company: "Grand Marriage Hall", type: "waste", amount: 120, location: "Bandra", lat: 19.06, lng: 72.84 },
    { company: "Hyatt Regency", type: "fresh", amount: 28, location: "Andheri East", lat: 19.11, lng: 72.87 },
    { company: "Royal Banquet", type: "waste", amount: 85, location: "Juhu", lat: 19.10, lng: 72.83 },
    { company: "Seafood Corner", type: "fresh", amount: 15, location: "Worli", lat: 19.01, lng: 72.82 },
  ];
}

function selectRole(role) {
  document.getElementById('roleScreen').style.display = 'none';
  
  if (role === 'donor') {
    document.getElementById('donorScreen').classList.add('active');
  } else {
    document.getElementById('receiverScreen').classList.add('active');
    initMap();
  }
}

function backToRole() {
  document.getElementById('donorScreen').classList.remove('active');
  document.getElementById('receiverScreen').classList.remove('active');
  document.getElementById('roleScreen').style.display = 'flex';
}

function submitDonation() {
  const company = document.getElementById('companyName').value.trim();
  const type = document.getElementById('foodType').value;
  const amount = document.getElementById('amount').value;
  const location = document.getElementById('location').value.trim();
  const details = document.getElementById('details').value.trim();

  if (!company || !type || !amount || !location) {
    alert("Please fill all required fields");
    return;
  }

  const newDonation = {
    company,
    type,
    amount: parseFloat(amount),
    location,
    details,
    lat: 19.07 + (Math.random() - 0.5) * 0.2,
    lng: 72.87 + (Math.random() - 0.5) * 0.2
  };

  donations.push(newDonation);
  alert("✅ Donation listed successfully on GridLink.io!");
  
  // Clear form
  document.getElementById('companyName').value = '';
  document.getElementById('foodType').value = '';
  document.getElementById('amount').value = '';
  document.getElementById('location').value = '';
  document.getElementById('details').value = '';
}

function initMap() {
  if (map) return;

  loadSampleDonations();

  // Initialize the map container
  map = L.map('map').setView([19.0760, 72.8777], 11);

  // Satellite Map Layer (Esri World Imagery)
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri',
    maxZoom: 19
  }).addTo(map);

  // CRITICAL FIX: Wrap marker rendering in a short timeout to prevent rendering before map container wakes up
  setTimeout(() => {
    // Force Leaflet to recalculate container dimensions
    map.invalidateSize();

    // Map markers looping layout block
    donations.forEach(d => {
      // Color selector condition
      const markerColor = (d.type === 'fresh') ? '#22c55e' : '#ef4444';

      // Create vector circle marker
      const marker = L.circleMarker([d.lat, d.lng], {
        radius: 10,
        fillColor: markerColor,
        color: '#ffffff', // White outline
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(map);

      marker.bindPopup(`
        <b>${d.company}</b><br>
        ${d.type.toUpperCase()} Food • ${d.amount} kg<br>
        📍 ${d.location}
      `);
    });
  }, 100); 
}

// Initializer confirmation logger
console.log("%cGridLink.io Platform Loaded Successfully", "color: #1e40af; font-size: 14px");