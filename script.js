var map = L.map('map').setView([36.566, 6.467], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
}).addTo(map);

fetch('data/buildings.geojson')
  .then(response => response.json())
  .then(data => {
    L.geoJSON(data, {
      onEachFeature: function(feature, layer) {
        layer.bindPopup(`<b>${feature.properties.name}</b><br>المالك: ${feature.properties.owner}`);
      }
    }).addTo(map);
  });
