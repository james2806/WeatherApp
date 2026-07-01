const apiKey = "fe8d05441c2623709ec7a10d62a365fb";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchbox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }else {
        let data = await response.json();



    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "images/cloud.png.png";
    }
    else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "images/clear.png.png";
    }
    else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "images/rain.png.png";
    }
    else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "images/drizzle.png.png";
    }
    else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "images/mist.png.png";
    }
    

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
    }

   
}

searchBtn.addEventListener("click", () => {
checkWeather(searchbox.value);
})

