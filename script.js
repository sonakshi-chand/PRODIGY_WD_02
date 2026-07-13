const apiKey = "YOUR_API_KEY";

const weatherCard = document.getElementById("weatherCard");

function displayWeather(data){

    document.getElementById("city").innerText =
    data.name + ", " + data.sys.country;

    document.getElementById("temperature").innerText =
    Math.round(data.main.temp) + " °C";

    document.getElementById("condition").innerText =
    data.weather[0].description;

    document.getElementById("humidity").innerText =
    "Humidity : " + data.main.humidity + "%";

    document.getElementById("wind").innerText =
    "Wind Speed : " + data.wind.speed + " m/s";

    document.getElementById("feelsLike").innerText =
    "Feels Like : " + Math.round(data.main.feels_like) + " °C";

    document.getElementById("icon").src =
    "https://openweathermap.org/img/wn/" +
    data.weather[0].icon +
    "@2x.png";

    weatherCard.style.display = "block";
}

function getWeatherByCity(){

    const city = document.getElementById("cityInput").value;

    if(city===""){

        alert("Please enter a city.");

        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response=>response.json())
    .then(data=>{

       if (data.cod != 200) {
    console.log(data);
    alert(data.message);
    return;
}
        displayWeather(data);

    });
}

document.getElementById("locationBtn").addEventListener("click",()=>{

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(position=>{

            const lat=position.coords.latitude;

            const lon=position.coords.longitude;

            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
            .then(response=>response.json())
            .then(data=>{

                displayWeather(data);

            });

        });

    }else{

        alert("Geolocation is not supported.");

    }

});