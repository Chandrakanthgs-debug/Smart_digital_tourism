// Quick Links Component
document.addEventListener('DOMContentLoaded', () => {
  const quickLinksSection = document.getElementById('quick-links');
  
  // Create section container
  const container = document.createElement('div');
  container.className = 'container';
  
  // Create section title
  const sectionTitle = document.createElement('div');
  sectionTitle.className = 'section-title';
  sectionTitle.innerHTML = `
    <h2>Quick Access</h2>
    <p>Jump to our most popular features</p>
  `;
  
  // Create quick links container
  const linksContainer = document.createElement('div');
  linksContainer.className = 'quick-links-container';
  
  // Quick link data
  const quickLinks = [
    {
      title: 'Book Now',
      icon: 'fa-calendar-check',
      description: 'Find and book accommodations for your trip',
      link: 'accommodation.html'
    },
    {
      title: 'Explore',
      icon: 'fa-compass',
      description: 'Discover new destinations and experiences',
      link: 'destinations.html'
    },
    {
      title: 'VR Tours',
      icon: 'fa-vr-cardboard',
      description: 'Experience destinations in virtual reality',
      link: 'vr-tours.html'
    },
    {
      title: 'Plan Trip',
      icon: 'fa-route',
      description: 'Create your perfect itinerary with AI assistance',
      link: 'itinerary.html'
    }
  ];
  
  // Create quick link cards
  quickLinks.forEach(link => {
    const card = document.createElement('div');
    card.className = 'quick-link-card';
    
    const cardContent = document.createElement('div');
    cardContent.style.padding = '30px';
    cardContent.style.textAlign = 'center';
    
    const iconContainer = document.createElement('div');
    iconContainer.style.fontSize = '3rem';
    iconContainer.style.marginBottom = '20px';
    iconContainer.style.color = '#3498db';
    
    const icon = document.createElement('i');
    icon.className = `fas ${link.icon}`;
    iconContainer.appendChild(icon);
    
    const title = document.createElement('h3');
    title.textContent = link.title;
    title.style.fontSize = '1.5rem';
    title.style.marginBottom = '15px';
    
    const description = document.createElement('p');
    description.textContent = link.description;
    description.style.marginBottom = '20px';
    description.style.color = '#666';
    
    const linkButton = document.createElement('a');
    linkButton.href = link.link;
    linkButton.className = 'btn btn-outline';
    linkButton.textContent = 'Go';
    
    cardContent.appendChild(iconContainer);
    cardContent.appendChild(title);
    cardContent.appendChild(description);
    cardContent.appendChild(linkButton);
    
    card.appendChild(cardContent);
    linksContainer.appendChild(card);
  });
  
  // Append elements to container
  container.appendChild(sectionTitle);
  container.appendChild(linksContainer);
  
  // Append container to section
  quickLinksSection.appendChild(container);
});