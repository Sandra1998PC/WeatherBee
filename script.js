let locationInput = document.getElementById("inputLocation");

let weatherData = [];

let form = document.getElementById("weatherForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.reset();
})

const getWeatherData = () => {
    weatherData = [];

    if (!locationInput) {
        console.log("Input element not found");
        return;
    }

    if (locationInput.value) {

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${locationInput.value}&units=metric&appid=ab28c52a99194872facf491e48f29c29`)
            .then(response => {
                console.log("Status:", response.status); // debug line
                return response.json();
            })
            .then(data => {
                console.log("Data:", data);
                weatherData.push(data);
                console.log("weatherData:", weatherData);
                if (weatherData[0].cod != 200) {
                    alert(weatherData[0].message)
                    return;
                }
                displayWeatherData();
            })
            .catch(error => {
                console.log("Error:", error);
                alert(error)
            }).catch(error => alert(error));
    }
    else{
        alert('Please enter a valid location')
    }
}

const displayWeatherData = () => {
    const weatherCard = document.getElementsByClassName("weatherCard")[0];
    weatherCard.innerHTML = ""; // Clear previous content
    if (weatherData.length > 0) {
        const temp = weatherData[0].main.temp
        console.log("Temperature in °C:", temp);
        let tempIcon = "";
        if (temp > 35) {
            tempIcon = "🔥";
        } else if (temp >= 25) {
            tempIcon = "🌡️";
        } else if (temp >= 15) {
            tempIcon = "🌤️";
        } else {
            tempIcon = "🥶";
        }

        let timestamp = weatherData[0].dt;
        let d = new Date(timestamp * 1000);
        let options = { day: '2-digit', month: 'short', year: 'numeric' };
        let formattedDate = d.toLocaleDateString('en-GB', options);
        let icon = "";
        let weatherMain = weatherData[0].weather[0].main;
        switch (weatherData[0].weather[0].main) {
            case "Clear":
                icon = "☀️"
                break;
            case "Clouds":
                icon = "☁️"
                break;
            case "Rain":
                icon = "🌧️"
                break;
            case "Thunderstorm":
                icon = "⛈️"
                break;
            case "snow":
                icon = "❄️"
                break;
            case "Mist":
                icon = "🌫️"
                break;
            case "Haze":
                icon = "🌫️"
                break;
            default:
                icon = "🌈"
        }
        console.log(formattedDate);
        const humidity = weatherData[0].main.humidity;
        let humidityIcon = "";
        if (humidity < 30) {
            humidityIcon = "🌵";
        } else if (humidity < 60) {
            humidityIcon = "💧";
        } else if (humidity < 80) {
            humidityIcon = "💦";
        } else {
            humidityIcon = "🌫️";
        }
        const windSpeed = weatherData[0].wind.speed;
        let windIcon = "";
        if (windSpeed < 5) {
            windIcon = "🍃";
        } else if (windSpeed < 10) {
            windIcon = "💨";
        } else {
            windIcon = "🌪️";
        }
        weatherCard.innerHTML = `
        <div style="background-color: rgba(0, 0, 0, 0.47);"
        class="text-light mt-3 p-5 rounded shadow d-flex flex-column justify-content-center align-items-center w-100">
                <h4>${weatherData[0].name}</h4>
                <h6 class="text-light">${formattedDate}</h6>
                <h1 class="text-light pt-5 fs-1">${tempIcon} ${temp.toFixed(2)}°C</h1>

                <h4 class="text-light">${icon} ${weatherMain}</h4>
                <span class="text-light mt-3">${humidityIcon} Humidity: ${humidity}%</span>
                <span class="text-light mt-3">${windIcon} Wind Speed: ${windSpeed} m/s</span>
            </div>`
    }
}
