const apiKey = "f628d49c1aec5f34ee429893fc540648";

function getSuggestion(temp, condition) {
    if (condition === "Rain" && temp < 10) {
        return "It's raining 🌧️ - visit museums or indoor activities.";
    } else if (condition === "Clear") {
        return "Sunny ☀️ - perfect for sightseeing and walking around.";
    } else if (condition === "Clouds") {
        return "Cloudy ☁️ - good weather for exploring the city.";
    } else if (temp < 10) {
        return "Cold ❄️ - wear a warm coat and stay cosy.";
    } else {
        return "Enjoy your trip 🌍";
    }
}

function compareWeather() {
    let city1 = document.getElementById("city1").value.trim();
    let city2 = document.getElementById("city2").value.trim();

    let loading = document.getElementById("loading");
    let error = document.getElementById("error");
    let weather = document.getElementById("weather");

    if (city1 === "" || city2 === "") {
        error.innerText = "Please enter both cities.";
        loading.innerText = "";
        weather.innerHTML = "";
        return;
    }

    loading.innerText = "Comparing weather...";
    error.innerText = "";
    weather.innerHTML = "";

    let url1 = `https://api.openweathermap.org/data/2.5/weather?q=${city1}&appid=${apiKey}&units=metric`;
    let url2 = `https://api.openweathermap.org/data/2.5/weather?q=${city2}&appid=${apiKey}&units=metric`;

    Promise.all([
        fetch(url1).then(response => response.json()),
        fetch(url2).then(response => response.json())
    ])
    .then(([data1, data2]) => {
        console.log("City 1 response;", data1);
        console.log("City 2 response;", data2);

        if (data1.cod != 200 || data2.cod != 200) {
            loading.innerText = "";
            error.innerText = 
             `Error: ${data1.message || "City 1 failed" } | ${data2.message || "City 2 failed" } `;
             return;
        
        }

        let temp1 = data1.main.temp;
        let condition1 = data1.weather[0].main;
        let suggestion1 = getSuggestion(temp1, condition1);

        let temp2 = data2.main.temp;
        let condition2 = data2.weather[0].main;
        let suggestion2 = getSuggestion(temp2, condition2);

        let bestCity = "";
        if (temp1 > temp2) {
            bestCity = city1;
        } else if (temp2 > temp1) {
            bestCity = city2;
        } else {
            bestCity = "Both cities are equally warm today";
        }

        loading.innerText = "";

        weather.innerHTML = `
            <h2>${city1}</h2>
            <p>Temperature: ${temp1}°C</p>
            <p>Condition: ${condition1}</p>
            <p>Travel Tip: ${suggestion1}</p>

            <hr>

            <h2>${city2}</h2>
            <p>Temperature: ${temp2}°C</p>
            <p>Condition: ${condition2}</p>
            <p>Travel Tip: ${suggestion2}</p>

            <hr>

            <h2>Recommended destination: ${bestCity}</h2>
        `;
    })
    .catch(err => {
        loading.innerText = "";
        error.innerText = "Something went wrong while fetching weather data.";
        weather.innerHTML = "";
        console.log(err);
    });
}