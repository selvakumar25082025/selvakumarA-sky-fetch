// Your OpenWeatherMap API Key
const API_KEY = '2e7dd3968fe4148d01afd53b8247f2c7';  // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Function to fetch weather data
function getWeather(city) {
    // Build the complete URL
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    
    // Make API call using Axios
    axios.get(url)
        .then(function(response) {
            // Success! We got the data
            console.log('Weather Data:', response.data);
            displayWeather(response.data);
        })
        .catch(function(error) {
            // Something went wrong
            console.error('Error fetching weather:', error);
            document.getElementById('weather-display').innerHTML = 
                '<p class="loading">Could not fetch weather data. Please try again.</p>';
        });
}

// Function to display weather data
function displayWeather(data) {
    // Extract the data we need
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    
    // Create HTML to display
    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;
    
    // Put it on the page
    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Call the function when page loads
getWeather('London');
getWeather('Paris');     // Try Paris
getWeather('New York');  // Try New York
getWeather('Tokyo');     // Try Tokyo

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherDisplay = document.getElementById("weather-display");

function showLoading(){

weatherDisplay.innerHTML = `
<div class="loading-container">
<div class="spinner"></div>
<p>Loading weather...</p>
</div>
`;

}

function showError(message){

weatherDisplay.innerHTML = `
<div class="error-message">
<h3>⚠️ Error</h3>
<p>${message}</p>
</div>
`;

}

function displayWeather(data){

const html = `
<div class="weather-card">

<h2>${data.name}</h2>

<p class="temp">${data.main.temp}°C</p>

<p>${data.weather[0].description}</p>

<p>Humidity: ${data.main.humidity}%</p>

<p>Wind: ${data.wind.speed} m/s</p>

</div>
`;

weatherDisplay.innerHTML = html;

cityInput.focus();

}

async function getWeather(city){

showLoading();

searchBtn.disabled = true;
searchBtn.textContent = "Searching...";

const url = ${API_URL}?q=${city}&appid=${API_KEY}&units=metric;

try{

const response = await axios.get(url);

displayWeather(response.data);

}
catch(error){

if(error.response && error.response.status === 404){

showError("City not found. Please check spelling.");

}
else{

showError("Something went wrong. Try again later.");

}

}
finally{

searchBtn.disabled = false;
searchBtn.textContent = "Search";

}

}

function searchCity(){

const city = cityInput.value.trim();

if(!city){

showError("Please enter a city name");

return;

}

if(city.length < 2){

showError("City name too short");

return;

}

getWeather(city);

cityInput.value = "";

}

searchBtn.addEventListener("click", searchCity);

cityInput.addEventListener("keypress", function(event){

if(event.key === "Enter"){

searchCity();

}

});

weatherDisplay.innerHTML = `
<p>Enter a city name to get weather 🌍</p>
`;