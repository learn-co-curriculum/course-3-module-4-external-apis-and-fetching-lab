// index.js
const weatherApi = "https://api.weather.gov/alerts/active?area="

// Get DOM elements
const stateInput = document.getElementById('state-input')
const fetchButton = document.getElementById('fetch-alerts')
const alertsDisplay = document.getElementById('alerts-display')
const errorMessage = document.getElementById('error-message')

// Add event listener to the button
fetchButton.addEventListener('click', fetchWeatherAlerts)

async function fetchWeatherAlerts() {
  const stateAbbr = stateInput.value.trim()
  
  // Validate input
  if (!stateAbbr) {
    displayError('Please enter a state abbreviation.')
    return
  }
  
  try {
    // Clear previous error messages
    clearError()
    
    // Clear previous alerts
    alertsDisplay.innerHTML = ''
    
    // Fetch data from API
    const response = await fetch(weatherApi + stateAbbr)
    const data = await response.json()
    
    // Display alerts
    const title = data.title
    const alertCount = data.features.length
    
    // Create summary message
    const summaryDiv = document.createElement('div')
    summaryDiv.textContent = `${title}: ${alertCount}`
    alertsDisplay.appendChild(summaryDiv)
    
    // Create list of alert headlines
    if (data.features.length > 0) {
      const headlinesDiv = document.createElement('div')
      data.features.forEach(alert => {
        const headline = alert.properties.headline
        const headlineElement = document.createElement('div')
        headlineElement.textContent = headline
        headlinesDiv.appendChild(headlineElement)
      })
      alertsDisplay.appendChild(headlinesDiv)
    }
    
    // Clear input field
    stateInput.value = ''
  } catch (err) {
    displayError(err.message)
  }
}

function displayError(message) {
  errorMessage.textContent = message
  errorMessage.classList.remove('hidden')
}

function clearError() {
  errorMessage.textContent = ''
  errorMessage.classList.add('hidden')
}