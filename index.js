// // Your code here!
// document.addEventListener("DOMContentLoaded", () => {
    async function fetchWeatherAlerts(state) {
    try {
        const response = await fetch(`https://api.weather.gov/alerts/active?area=${state}`)
        const data = await response.json()
        console.log(data)
        displayAlerts(data)
    } catch (error) {
        console.log(error)
    }
    }

    const input = document.getElementById('state-input')
        let lastInput;
        input.addEventListener('input', (event) => {
            lastInput = event.target.value;
        })

    function displayAlerts(data) {
        const enter = document.getElementById('fetch-alerts');
        const display = document.getElementById('alerts-display');
        enter.addEventListener('click', () => {
            const titleElement = document.createElement('h2')
            const alertElement = document.createElement('h3')
            titleElement.textContent = `${data.title}: ${data.features.length}`
            alertElement.textContent = `headline : ${data.features.properties[0].headline}`
            display.append(titleElement, alertElement)
    })
    }

// });

// async function fetchWeatherAlerts(state) {
//     try {
//         const response = await fetch(`https://api.weather.gov/alerts/active?area=${state}`)
//         const data = await response.json()
//         console.log(data)
//         displayAlerts(data)
//     } catch (error) {
//         console.log(error)
//     }
// }

// function displayAlerts(data) {
//     const display = document.getElementById('alerts-display');
//     const titleElement = document.createElement('h2')
//     const alertElement = document.createElement('h3')
//     titleElement.textContent = `${data.title}: ${data.features.length}`
//     alertElement.textContent = `headline" : ${headline}`
//     display.append(titleElement, alertElement)
// }

// fetchWeatherAlerts('CA')


// function buildToDo() {
//     const myList = document.getElementById('tasks');
//     const newLi = document.createElement('li');
//     newLi.textContent = `${lastInput}`;
//     myList.append(newLi);
//   }

//   const form = document.getElementById('create-task-form');
//   form.addEventListener('submit', (event) => {
//     event.preventDefault();
//     buildToDo();
//   })