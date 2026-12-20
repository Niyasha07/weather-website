console.log("JavaScript Connected!");
// 1. HTML elements ko connect karna

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");


// 2. Weather condition batane wala function

function getWeatherDescription(code) {

    if (code === 0) return "Clear Sky";
    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";

    if (code === 45 || code === 48) return "Foggy";

    if (code >= 51 && code <= 57) return "Drizzle";

    if (code >= 61 && code <= 67) return "Rainy";

    if (code >= 71 && code <= 77) return "Snowy";

    if (code >= 80 && code <= 82) return "Rain Showers";

    if (code >= 85 && code <= 86) return "Snow Showers";

    if (code >= 95) return "Thunderstorm";

    return "Unknown";
}


// 3. Weather fetch karne wala function

async function getWeather(city) {

    try {

        cityName.textContent = "Loading...";

        // City ki location find karna

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const place = geoData.results[0];

        // Weather API se data lena

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
        );

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;
 // 1. WINTER BACKGROUND
if (current.temperature_2m <= 15) {
    document.body.classList.add("winter");
} else {
    document.body.classList.remove("winter");
}

// 2. SNOWFALL ANIMATION
if (current.weather_code >= 71 && current.weather_code <= 86) {
    document.body.classList.add("snowing");
} else {
    document.body.classList.remove("snowing");
}

// 3. RAIN ANIMATION
if (
    (current.weather_code >= 51 && current.weather_code <= 67) ||
    (current.weather_code >= 80 && current.weather_code <= 82) ||
    (current.weather_code >= 95)
) {
    document.body.classList.add("raining");
} else {
    document.body.classList.remove("raining");
}
        cityName.textContent = place.name;

        temperature.textContent =
            current.temperature_2m + " °C";

        condition.textContent =
            getWeatherDescription(current.weather_code);

        humidity.textContent =
            "Humidity: " + current.relative_humidity_2m + "%";

        wind.textContent =
            "Wind Speed: " + current.wind_speed_10m + " km/h";

    }

    catch (error) {

        cityName.textContent = "Weather Unavailable";
        temperature.textContent = "-- °C";
        condition.textContent = error.message;
        humidity.textContent = "Humidity: --";
        wind.textContent = "Wind Speed: --";

    }

}


// 4. Search button click event

searchBtn.addEventListener("click", function() {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    getWeather(city);

});


// 5. Enter key se bhi search kar sakte hain

cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});


// 6. Default city: Patna

getWeather("Patna");
