// index.js
const weatherApi = "https://api.weather.gov/alerts/active?area="

const stateInput = document.getElementById("state-input");
const fetchButton = document.getElementById("fetch-alerts");
const alertsDisplay = document.getElementById("alerts-display");
const errorMessage = document.getElementById("error-message");

function clearError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function displayError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function displayAlerts(data) {
  alertsDisplay.innerHTML = "";

  const summary = document.createElement("p");
  summary.textContent = `Current watches, warnings and advisories for ${data.title}: ${data.features.length}`;
  alertsDisplay.appendChild(summary);

  const list = document.createElement("ul");
  data.features.forEach(alert => {
    const listItem = document.createElement("li");
    listItem.textContent = alert.properties.headline;
    list.appendChild(listItem);
  });
  alertsDisplay.appendChild(list);
}

async function fetchWeatherAlerts(stateAbbr) {
  const response = await fetch(`${weatherApi}${stateAbbr}`);
  if (!response.ok) {
    throw new Error(`Unable to fetch alerts for "${stateAbbr}". Please try again`);
  }

  return await response.json();
}

function handleFetchClick() {
  const stateAbbr = stateInput.value.trim();

  if (!stateAbbr) {
    displayError("Please enter a state abbreviation");
    return;
  }

  fetchWeatherAlerts(stateAbbr)
    .then(data => {
      displayAlerts(data);
      clearError();
    })
    .catch(errorObject => {
      displayError(errorObject.message);
    })
    .finally(() => {
      stateInput.value = "";
    });
}

fetchButton.addEventListener("click", handleFetchClick);

module.exports = {
  fetchWeatherAlerts,
  displayAlerts,
  displayError,
  clearError,
  handleFetchClick,
};