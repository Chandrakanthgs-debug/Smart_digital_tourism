// AI Recommendation Component
document.addEventListener('DOMContentLoaded', () => {
  const aiSection = document.getElementById('ai-recommendation');
  
  // Create section container
  const container = document.createElement('div');
  container.className = 'container';
  
  // Create section content
  const sectionContent = document.createElement('div');
  sectionContent.className = 'ai-recommendation-content';
  sectionContent.style.display = 'flex';
  sectionContent.style.flexWrap = 'wrap';
  sectionContent.style.gap = '40px';
  sectionContent.style.alignItems = 'center';
  sectionContent.style.justifyContent = 'space-between';
  
  // Create left content (text)
  const leftContent = document.createElement('div');
  leftContent.className = 'ai-text';
  leftContent.style.flex = '1';
  leftContent.style.minWidth = '300px';
  
  const title = document.createElement('h2');
  title.textContent = 'Plan Your Smart Trip';
  title.style.fontSize = '2.5rem';
  title.style.marginBottom = '20px';
  
  const description = document.createElement('p');
  description.textContent = 'Let our AI assistant help you create the perfect itinerary based on your preferences, budget, and travel style.';
  description.style.fontSize = '1.1rem';
  description.style.marginBottom = '30px';
  description.style.lineHeight = '1.6';
  
  const startButton = document.createElement('button');
  startButton.className = 'btn';
  startButton.textContent = 'Start Planning';
  startButton.style.padding = '12px 25px';
  startButton.style.fontSize = '1.1rem';
  
  leftContent.appendChild(title);
  leftContent.appendChild(description);
  leftContent.appendChild(startButton);
  
  // Create right content (questionnaire preview)
  const rightContent = document.createElement('div');
  rightContent.className = 'ai-questionnaire';
  rightContent.style.flex = '1';
  rightContent.style.minWidth = '300px';
  rightContent.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
  rightContent.style.backdropFilter = 'blur(10px)';
  rightContent.style.padding = '30px';
  rightContent.style.borderRadius = '15px';
  rightContent.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
  
  const questionTitle = document.createElement('h3');
  questionTitle.textContent = 'Quick Preferences';
  questionTitle.style.marginBottom = '20px';
  questionTitle.style.fontSize = '1.5rem';
  
  const form = document.createElement('form');
  
  // Create form fields
  const fields = [
    { label: 'Where would you like to go?', type: 'text', placeholder: 'Destination' },
    { label: 'What\'s your budget?', type: 'select', options: ['Budget', 'Moderate', 'Premium', 'Luxury'] },
    { label: 'How many days?', type: 'number', placeholder: 'Number of days' },
    { label: 'What are you interested in?', type: 'select', options: ['Beach', 'Culture', 'Adventure', 'Food', 'Nature'] }
  ];
  
  fields.forEach(field => {
    const fieldContainer = document.createElement('div');
    fieldContainer.style.marginBottom = '20px';
    
    const label = document.createElement('label');
    label.textContent = field.label;
    label.style.display = 'block';
    label.style.marginBottom = '8px';
    label.style.fontSize = '0.95rem';
    
    let input;
    
    if (field.type === 'select') {
      input = document.createElement('select');
      input.style.width = '100%';
      input.style.padding = '10px';
      input.style.borderRadius = '5px';
      input.style.border = 'none';
      input.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
      
      field.options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.toLowerCase();
        optionElement.textContent = option;
        input.appendChild(optionElement);
      });
    } else {
      input = document.createElement('input');
      input.type = field.type;
      input.placeholder = field.placeholder;
      input.style.width = '100%';
      input.style.padding = '10px';
      input.style.borderRadius = '5px';
      input.style.border = 'none';
      input.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
    }
    
    fieldContainer.appendChild(label);
    fieldContainer.appendChild(input);
    form.appendChild(fieldContainer);
  });
  
  const submitButton = document.createElement('button');
  submitButton.type = 'submit';
  submitButton.className = 'btn';
  submitButton.textContent = 'Get Recommendations';
  submitButton.style.width = '100%';
  
  form.appendChild(submitButton);
  
  rightContent.appendChild(questionTitle);
  rightContent.appendChild(form);
  
  // Append content to section
  sectionContent.appendChild(leftContent);
  sectionContent.appendChild(rightContent);
  container.appendChild(sectionContent);
  aiSection.appendChild(container);
});