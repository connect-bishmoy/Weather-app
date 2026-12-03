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

    document.getElementById("temp").innerText = Math.round(current.temperature_2m) + "°C";
    document.getElementById("cityName").innerText = cityName;
    document.getElementById("humidity").innerText = current.relative_humidity_2m + "%";
    document.getElementById("windSpeed").innerText = current.wind_speed_10m + " km/h";

    updateWeatherIcon(current.weather_code);
}

// Function to change FontAwesome icon based on weather code
function updateWeatherIcon(code) {
    const iconElement = document.getElementById("weatherIcon");
    const descText = document.getElementById("description");

    // Reset classes
    iconElement.className = "weather-icon";

    if (code === 0) {
        iconElement.classList.add("fa-solid", "fa-sun");
        descText.innerText = "Clear sky";
    } else if (code >= 1 && code <= 3) {
        iconElement.classList.add("fa-solid", "fa-cloud-sun");
        descText.innerText = "Partly cloudy";
    } else if (code >= 45 && code <= 48) {
        iconElement.classList.add("fa-solid", "fa-smog");
        descText.innerText = "Mist";
    } else if (code >= 51 && code <= 67) {
        iconElement.classList.add("fa-solid", "fa-cloud-rain");
        descText.innerText = "Rain";
    } else {
        iconElement.classList.add("fa-solid", "fa-cloud");
        descText.innerText = "Clouds";
    }
}

// Search Button Click
searchBtn.addEventListener("click", () => {
    const city = searchInput.value;
    if (city) getCoordinates(city);
});

// Enter Key Press
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = searchInput.value;
        if (city) getCoordinates(city);
    }
});

// Load default city
getCoordinates("Agartala");