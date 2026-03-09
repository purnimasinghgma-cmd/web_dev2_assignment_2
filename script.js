console.log("Script Started");

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const historyList = document.getElementById("historyList");

// ===============================
// Search Button Click
// ===============================
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    getWeather(city);
});

// ===============================
// Async/Await Weather Fetch
// ===============================
async function getWeather(city) {

    console.log("getWeather started");

    try {
        weatherCard.classList.add("hidden");

        console.log("Fetching coordinates...");

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found");
        }

        const { latitude, longitude, name } = geoData.results[0];

        console.log("Coordinates received");

        console.log("Fetching weather data...");

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        const weatherData = await weatherResponse.json();

        console.log("Weather data received");

        displayWeather(name, weatherData.current_weather.temperature);

        saveToLocalStorage(name);

    } catch (error) {
        console.log("Error caught:", error);
        weatherCard.innerHTML = `<p style="color:yellow;">${error.message}</p>`;
        weatherCard.classList.remove("hidden");
    }

    console.log("getWeather ended");
}

// ===============================
// Display Weather
// ===============================
function displayWeather(city, temp) {
    weatherCard.innerHTML = `
        <h2>${city}</h2>
        <p>🌡 Temperature: ${temp}°C</p>
    `;
    weatherCard.classList.remove("hidden");
}

// ===============================
// Local Storage
// ===============================
function saveToLocalStorage(city) {
    let history = JSON.parse(localStorage.getItem("cities")) || [];

    if (!history.includes(city)) {
        history.push(city);
        localStorage.setItem("cities", JSON.stringify(history));
    }

    loadHistory();
}

function loadHistory() {
    historyList.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("cities")) || [];

    history.forEach(city => {
        const li = document.createElement("li");
        li.textContent = city;
        li.addEventListener("click", () => {
            getWeather(city);
        });
        historyList.appendChild(li);
    });
}

window.onload = loadHistory;

// ===============================
// Promise (.then/.catch) Demo
// ===============================
function promiseDemo() {
    console.log("Promise demo started");

    fetch("https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.23&current_weather=true")
        .then(res => res.json())
        .then(data => {
            console.log("Promise resolved:", data);
        })
        .catch(err => {
            console.log("Promise rejected:", err);
        });

    console.log("Promise demo ended");
}

promiseDemo();

console.log("Script Ended");