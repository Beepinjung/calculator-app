// API key from WeatherAPI.com
const API_KEY = 'f2417e88c1f94294ab7165830250108'; // REPLACE THIS!

// DOM Elements
const searchBar = document.querySelector('.search-bar');
const searchBtn = document.querySelector('.search-btn');
const cityElement = document.querySelector('.city');
const dateElement = document.querySelector('.date');
const tempElement = document.querySelector('.temp');
const weatherElement = document.querySelector('.weather');
const hiLowElement = document.querySelector('.hi-low');
const humidityElement = document.querySelector('.humidity');
const windElement = document.querySelector('.wind');

// Fetch weather data
async function fetchWeather(city) {
    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
        );
        
        if (!response.ok) {
            throw new Error('City not found or API error');
        }
        
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.error("Error fetching weather:", error);
        cityElement.textContent = "Error: " + error.message;
        tempElement.textContent = "-°C";
        weatherElement.textContent = "-";
    }
}

// Display weather data
function displayWeather(data) {
    cityElement.textContent = `${data.location.name}, ${data.location.country}`;
    tempElement.textContent = `${data.current.temp_c}°C`;
    weatherElement.textContent = data.current.condition.text;
    humidityElement.textContent = `${data.current.humidity}%`;
    windElement.textContent = `${data.current.wind_kph} km/h`;
    
    // WeatherAPI doesn't provide min/max in free tier, so hide this:
    hiLowElement.textContent = ""; 
}

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = searchBar.value.trim();
    if (city) fetchWeather(city);
});

searchBar.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        const city = searchBar.value.trim();
        if (city) fetchWeather(city);
    }
});

// Load default city
fetchWeather('London');