// Map Explorer Component for Smart Tourism Website

document.addEventListener('DOMContentLoaded', () => {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  // Create map explorer section
  const mapExplorerSection = document.createElement('section');
  mapExplorerSection.className = 'map-explorer-section';
  mapExplorerSection.id = 'map-explorer';

  // Create section title
  const sectionTitle = document.createElement('h2');
  sectionTitle.className = 'section-title';
  sectionTitle.textContent = 'Destination Explorer';
  
  // Create map container
  const mapContainer = document.createElement('div');
  mapContainer.className = 'map-container';
  mapContainer.id = 'map';
  
  // Create destination info panel
  const infoPanel = document.createElement('div');
  infoPanel.className = 'info-panel';
  
  const infoPanelTitle = document.createElement('h3');
  infoPanelTitle.textContent = 'Destination Details';
  
  const destinationInfo = document.createElement('div');
  destinationInfo.className = 'destination-info';
  destinationInfo.innerHTML = '<p>Select a destination on the map to see details</p>';
  
  infoPanel.appendChild(infoPanelTitle);
  infoPanel.appendChild(destinationInfo);
  
  // Create map controls
  const mapControls = document.createElement('div');
  mapControls.className = 'map-controls';
  
  // Create region filter
  const regionFilter = document.createElement('div');
  regionFilter.className = 'filter-group';
  
  const regionLabel = document.createElement('label');
  regionLabel.textContent = 'Region:';
  
  const regionSelect = document.createElement('select');
  regionSelect.id = 'region-filter';
  
  const regionOptions = ['All Regions', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];
  regionOptions.forEach(option => {
    const optionElement = document.createElement('option');
    optionElement.value = option === 'All Regions' ? '' : option.toLowerCase();
    optionElement.textContent = option;
    regionSelect.appendChild(optionElement);
  });
  
  regionFilter.appendChild(regionLabel);
  regionFilter.appendChild(regionSelect);
  
  // Create budget filter
  const budgetFilter = document.createElement('div');
  budgetFilter.className = 'filter-group';
  
  const budgetLabel = document.createElement('label');
  budgetLabel.textContent = 'Budget:';
  
  const budgetSelect = document.createElement('select');
  budgetSelect.id = 'budget-filter';
  
  const budgetOptions = ['Any Budget', 'Budget', 'Moderate', 'Luxury'];
  budgetOptions.forEach(option => {
    const optionElement = document.createElement('option');
    optionElement.value = option === 'Any Budget' ? '' : option.toLowerCase();
    optionElement.textContent = option;
    budgetSelect.appendChild(optionElement);
  });
  
  budgetFilter.appendChild(budgetLabel);
  budgetFilter.appendChild(budgetSelect);
  
  // Create type filter
  const typeFilter = document.createElement('div');
  typeFilter.className = 'filter-group';
  
  const typeLabel = document.createElement('label');
  typeLabel.textContent = 'Type:';
  
  const typeSelect = document.createElement('select');
  typeSelect.id = 'type-filter';
  
  const typeOptions = ['All Types', 'Beach', 'Mountain', 'City', 'Cultural', 'Adventure'];
  typeOptions.forEach(option => {
    const optionElement = document.createElement('option');
    optionElement.value = option === 'All Types' ? '' : option.toLowerCase();
    optionElement.textContent = option;
    typeSelect.appendChild(optionElement);
  });
  
  typeFilter.appendChild(typeLabel);
  typeFilter.appendChild(typeSelect);
  
  // Create apply button
  const applyButton = document.createElement('button');
  applyButton.className = 'apply-button';
  applyButton.textContent = 'Apply Filters';
  
  // Add all filters to map controls
  mapControls.appendChild(regionFilter);
  mapControls.appendChild(budgetFilter);
  mapControls.appendChild(typeFilter);
  mapControls.appendChild(applyButton);
  
  // Append all elements to the map explorer section
  mapExplorerSection.appendChild(sectionTitle);
  mapExplorerSection.appendChild(mapControls);
  mapExplorerSection.appendChild(mapContainer);
  mapExplorerSection.appendChild(infoPanel);
  
  // Append map explorer section to main content
  mainContent.appendChild(mapExplorerSection);
  
  // Initialize map (using a placeholder for now)
  initializeMap();
  
  // Add event listeners
  applyButton.addEventListener('click', applyFilters);
  
  // Map initialization function
  function initializeMap() {
    // Create a simple placeholder map with clickable destinations
    const destinations = [
      { name: 'Paris', lat: 48.8566, lng: 2.3522, region: 'europe', budget: 'luxury', type: 'city' },
      { name: 'Bali', lat: -8.4095, lng: 115.1889, region: 'asia', budget: 'moderate', type: 'beach' },
      { name: 'Tokyo', lat: 35.6762, lng: 139.6503, region: 'asia', budget: 'luxury', type: 'city' },
      { name: 'New York', lat: 40.7128, lng: -74.0060, region: 'americas', budget: 'luxury', type: 'city' },
      { name: 'Cape Town', lat: -33.9249, lng: 18.4241, region: 'africa', budget: 'moderate', type: 'beach' },
      { name: 'Sydney', lat: -33.8688, lng: 151.2093, region: 'oceania', budget: 'luxury', type: 'city' }
    ];
    
    // Create map markers
    const map = document.getElementById('map');
    map.innerHTML = '';
    map.style.position = 'relative';
    map.style.height = '400px';
    map.style.backgroundColor = '#e6f7ff';
    map.style.borderRadius = '8px';
    map.style.overflow = 'hidden';
    
    // Add a simple world map background
    const worldMap = document.createElement('div');
    worldMap.className = 'world-map-bg';
    worldMap.style.position = 'absolute';
    worldMap.style.top = '0';
    worldMap.style.left = '0';
    worldMap.style.width = '100%';
    worldMap.style.height = '100%';
    worldMap.style.backgroundImage = 'url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI1MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTMwMCAxMDBNNDAwIDEwME01MDAgMTAwTTYwMCAxMDBNMzAwIDIwME00MDAgMjAwTTUwMCAyMDBNNjAwIDIwME0zMDAgMzAwTTQwMCAzMDBNNTAwIDMwME02MDAgMzAwTTMwMCA0MDBNNDAwIDQwME01MDAgNDAwTTYwMCA0MDAiIHN0cm9rZT0iIzAwNzdiZiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PC9zdmc+")';
    worldMap.style.backgroundSize = 'cover';
    worldMap.style.opacity = '0.3';
    map.appendChild(worldMap);
    
    // Add destination markers
    destinations.forEach(dest => {
      const marker = document.createElement('div');
      marker.className = 'map-marker';
      marker.dataset.name = dest.name;
      marker.dataset.region = dest.region;
      marker.dataset.budget = dest.budget;
      marker.dataset.type = dest.type;
      
      // Position marker on the map (simple conversion for demo)
      const x = ((dest.lng + 180) / 360) * 100;
      const y = ((90 - dest.lat) / 180) * 100;
      
      marker.style.position = 'absolute';
      marker.style.left = `${x}%`;
      marker.style.top = `${y}%`;
      marker.style.width = '12px';
      marker.style.height = '12px';
      marker.style.backgroundColor = '#e74c3c';
      marker.style.borderRadius = '50%';
      marker.style.transform = 'translate(-50%, -50%)';
      marker.style.boxShadow = '0 0 0 4px rgba(231, 76, 60, 0.3)';
      marker.style.cursor = 'pointer';
      marker.style.zIndex = '10';
      marker.style.transition = 'all 0.3s ease';
      
      // Add hover effect
      marker.addEventListener('mouseenter', () => {
        marker.style.width = '16px';
        marker.style.height = '16px';
        marker.style.backgroundColor = '#c0392b';
        
        // Show tooltip
        const tooltip = document.createElement('div');
        tooltip.className = 'marker-tooltip';
        tooltip.textContent = dest.name;
        tooltip.style.position = 'absolute';
        tooltip.style.bottom = '100%';
        tooltip.style.left = '50%';
        tooltip.style.transform = 'translateX(-50%)';
        tooltip.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        tooltip.style.color = 'white';
        tooltip.style.padding = '4px 8px';
        tooltip.style.borderRadius = '4px';
        tooltip.style.fontSize = '12px';
        tooltip.style.whiteSpace = 'nowrap';
        tooltip.style.marginBottom = '8px';
        tooltip.style.zIndex = '20';
        marker.appendChild(tooltip);
      });
      
      marker.addEventListener('mouseleave', () => {
        marker.style.width = '12px';
        marker.style.height = '12px';
        marker.style.backgroundColor = '#e74c3c';
        
        // Remove tooltip
        const tooltip = marker.querySelector('.marker-tooltip');
        if (tooltip) marker.removeChild(tooltip);
      });
      
      // Add click event
      marker.addEventListener('click', () => {
        // Update destination info panel
        const destinationInfo = document.querySelector('.destination-info');
        destinationInfo.innerHTML = `
          <h4>${dest.name}</h4>
          <p><strong>Region:</strong> ${dest.region.charAt(0).toUpperCase() + dest.region.slice(1)}</p>
          <p><strong>Budget:</strong> ${dest.budget.charAt(0).toUpperCase() + dest.budget.slice(1)}</p>
          <p><strong>Type:</strong> ${dest.type.charAt(0).toUpperCase() + dest.type.slice(1)}</p>
          <button class="view-details-btn">View Full Details</button>
        `;
        
        // Highlight selected marker
        document.querySelectorAll('.map-marker').forEach(m => {
          m.style.backgroundColor = '#e74c3c';
          m.style.boxShadow = '0 0 0 4px rgba(231, 76, 60, 0.3)';
          m.style.zIndex = '10';
        });
        marker.style.backgroundColor = '#2ecc71';
        marker.style.boxShadow = '0 0 0 6px rgba(46, 204, 113, 0.4)';
        marker.style.zIndex = '20';
      });
      
      map.appendChild(marker);
    });
  }
  
  // Filter application function
  function applyFilters() {
    const regionFilter = document.getElementById('region-filter').value;
    const budgetFilter = document.getElementById('budget-filter').value;
    const typeFilter = document.getElementById('type-filter').value;
    
    // Filter markers
    document.querySelectorAll('.map-marker').forEach(marker => {
      const region = marker.dataset.region;
      const budget = marker.dataset.budget;
      const type = marker.dataset.type;
      
      const regionMatch = !regionFilter || region === regionFilter;
      const budgetMatch = !budgetFilter || budget === budgetFilter;
      const typeMatch = !typeFilter || type === typeFilter;
      
      if (regionMatch && budgetMatch && typeMatch) {
        marker.style.display = 'block';
      } else {
        marker.style.display = 'none';
      }
    });
  }
});

// Add styles for the map explorer
const style = document.createElement('style');
style.textContent = `
  .map-explorer-section {
    padding: 40px 20px;
    background-color: #f8f9fa;
  }
  
  .section-title {
    text-align: center;
    margin-bottom: 30px;
    color: #2c3e50;
    font-size: 2.5rem;
  }
  
  .map-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 20px;
    padding: 15px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
  
  .filter-group {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  .filter-group label {
    font-weight: 600;
    color: #2c3e50;
  }
  
  .filter-group select {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    background-color: white;
    font-size: 14px;
  }
  
  .apply-button {
    padding: 8px 16px;
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
  }
  
  .apply-button:hover {
    background: linear-gradient(135deg, #2980b9, #3498db);
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
  
  .map-container {
    height: 400px;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    margin-bottom: 20px;
  }
  
  .info-panel {
    background-color: white;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
  
  .info-panel h3 {
    margin-top: 0;
    color: #2c3e50;
    border-bottom: 2px solid #3498db;
    padding-bottom: 10px;
    margin-bottom: 15px;
  }
  
  .destination-info h4 {
    color: #2c3e50;
    margin-bottom: 10px;
    font-size: 1.4rem;
  }
  
  .destination-info p {
    margin: 8px 0;
    color: #555;
  }
  
  .view-details-btn {
    margin-top: 15px;
    padding: 8px 16px;
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
  }
  
  .view-details-btn:hover {
    background: linear-gradient(135deg, #2980b9, #3498db);
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
  
  @media (max-width: 768px) {
    .map-controls {
      flex-direction: column;
      align-items: stretch;
    }
    
    .filter-group {
      flex-direction: column;
      align-items: flex-start;
    }
    
    .filter-group select {
      width: 100%;
    }
  }
`;

document.head.appendChild(style);