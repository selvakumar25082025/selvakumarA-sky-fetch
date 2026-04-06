const API_KEY = "YOUR_API_KEY"; // 🔴 Put your API key here

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherDisplay = document.getElementById("weather-display");

// Fetch weather
async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    showLoading();

    try {
        const response = await axios.get(url);
        displayWeather(response.data);
    } catch (error) {
        showError("City not found!");
    }
}

// Display weather
function displayWeather(data) {
    weatherDisplay.innerHTML = `
        <div class="weather-card">
            <h2>${data.name}</h2>
            <p>🌡️ Temp: ${data.main.temp}°C</p>
            <p>☁️ ${data.weather[0].description}</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
        </div>
    `;
}

// Show error
function showError(message) {
    weatherDisplay.innerHTML = `
        <div class="error-message">
            <p>⚠️ ${message}</p>
        </div>
    `;
}

// Loading spinner
function showLoading() {
    weatherDisplay.innerHTML = `
        <div class="spinner"></div>
        <p>Loading...</p>
    `;
}

// Button click
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city!");
        return;
    }

    getWeather(city);
});

// Enter key
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});