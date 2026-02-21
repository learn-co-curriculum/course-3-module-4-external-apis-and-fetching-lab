async function fetchWeatherAlerts(state) {
    try {
        const response = await fetch(`https://api.weather.gov/alerts/active?area=${state}`)
        const data = await response.json()
        console.log(data)
        displayAlerts(data)
    } catch (error) {
        console.log(error)
        displayError(error)
    }
}

function displayAlerts(data) {
    const errorDisplay = document.getElementById('error-message')
    errorDisplay.setAttribute('class', 'hidden')
    errorDisplay.textContent = ''

    const display = document.getElementById('alerts-display');
    const titleElement = document.createElement('h2')
    titleElement.textContent = `${data.title}: ${data.features.length}`
    const headlineContainer = document.createElement('ul')
    data.features.map((feature) => {
        const headlineElement = document.createElement('li')
        const text = feature.properties.headline
        headlineElement.textContent = text;
        headlineContainer.append(headlineElement)
    })

    display.replaceChildren(titleElement, headlineContainer)
}

function displayError(error) {
    const errorDisplay = document.getElementById('error-message')
    errorDisplay.removeAttribute('class')
    errorDisplay.textContent = error
}

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById('state-input')
    const submitButton = document.getElementById('fetch-alerts')
    submitButton.addEventListener('click', () => {
        const stateAbbreviation = input.value
        fetchWeatherAlerts(stateAbbreviation)
        input.value = ''
    })
})