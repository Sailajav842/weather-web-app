const apiKey = "ab4107e809dc51935aa7a8877c98a875";

async function getWeather(){

    const city =
    document.getElementById("cityInput").value;

    if(city === ""){
        alert("Enter city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetchWeather(url);
}

async function fetchWeather(url){

    try{

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("city")
        .innerText = data.name;

        document.getElementById("temp")
        .innerText =
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("description")
        .innerText =
        data.weather[0].description;

        document.getElementById("humidity")
        .innerText =
        `${data.main.humidity}%`;

        document.getElementById("wind")
        .innerText =
        `${data.wind.speed} km/h`;

        document.getElementById("feels")
        .innerText =
        `${Math.round(data.main.feels_like)}°C`;

        document.getElementById("weatherIcon")
        .src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }
    catch(error){

        alert("City not found");

    }
}

function getLocationWeather(){

    navigator.geolocation.getCurrentPosition(
        async position => {

        const lat = position.coords.latitude;

        const lon = position.coords.longitude;

        const url =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

        fetchWeather(url);

    });
}