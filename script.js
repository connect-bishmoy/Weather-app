const apiKey = ""; // We don't need a key for Open-Meteo!
const apiUrl = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto";

const searchInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

// Function to get coordinates of a city name
async function getCoordinates(city) {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    const response = await fetch(geoUrl);
    const data = await response.json();
    
    if (!data.results) {
        alert("City not found! Try another one.");
        return;
    }
    
    const lat = data.results[0].latitude;
    const lon = data.results[0].longitude;
    const name = data.results[0].name;
    
    getWeather(lat, lon, name);
}

// Function to get weather using coordinates
async function getWeather(lat, lon, cityName) {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;
    
    const response = await fetch(weatherUrl);
    const data = await response.json();
    const current = data.current;

    // Update the HTML elements with real data
    document.getElementById("temp").innerText = Math.round(current.temperature_2m) + "°C";
    document.getElementById("cityName").innerText = cityName;
    document.getElementById("humidity").innerText = current.relative_humidity_2m + "%";
    document.getElementById("windSpeed").innerText = current.wind_speed_10m + " km/h";

    // Change the weather icon based on the weather code
    updateWeatherIcon(current.weather_code);
}

// Helper function to pick the right icon based on Open-Meteo weather codes
function updateWeatherIcon(code) {
    const iconImg = document.getElementById("weatherIcon");
    const descText = document.getElementById("description");

    if (code === 0) {
        iconImg.src = "https://openweathermap.org/img/wn/01d@2x.png"; // Clear sky
        descText.innerText = "Clear sky";
    } else if (code >= 1 && code <= 3) {
        iconImg.src = "https://openweathermap.org/img/wn/02d@2x.png"; // Partly cloudy
        descText.innerText = "Partly cloudy";
    } else if (code >= 45 && code <= 48) {
        iconImg.src = "https://openweathermap.org/img/wn/50d@2x.png"; // Fog/Mist
        descText.innerText = "Mist";
    } else if (code >= 51 && code <= 67) {
        iconImg.src = "https://openweathermap.org/img/wn/10d@2x.png"; // Rain
        descText.innerText = "Rain";
    } else {
        iconImg.src = "https://openweathermap.org/img/wn/04d@2x.png"; // Clouds (Default)
        descText.innerText = "Clouds";
    }
}

// Event Listener for the Search Button
searchBtn.addEventListener("click", () => {
    const city = searchInput.value;
    if (city) {
        getCoordinates(city);
    }
});

// Event Listener for the "Enter" key
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = searchInput.value;
        if (city) {
            getCoordinates(city);
        }
    }
});

// Load default city on startup
getCoordinates("Delhi");