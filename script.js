console.log("write Javascript")

let searchBtn = document.querySelector(".searchBtn")
let weatherContent = document.querySelector(".weatherContent")
let box = document.querySelector(".box")
let searchInput = document.querySelector("#searchInput")

let cityName;

function formatTime(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC"
    });
}

searchBtn.addEventListener("click", () => {

    cityName = searchInput.value
    console.log(cityName)
    weatherContent.innerHTML = ""
    box.innerHTML = ""

    // Weather api and Dom update
    async function weatherData() {
        let key = '5446a7feb8a32787486a1a6d8e646067'
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${key}&units=metric`
        let response = await fetch(url)
        let data = await response.json()
        console.log(data)

        // for Perfect temp, same to  google
        let url2 = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${key}&units=metric`
        let response2 = await fetch(url2)
        let data2 = await response2.json()
        let forcastList2 = data2.list[1].main.temp;

        // Creat weatherCard and append html
        let div = document.createElement("div")
        div.classList.add("weatherCard")

        div.innerHTML = div.innerHTML + `
                    <div class="cardHead">
                        <h3>${data.name}, ${data.sys.country}</h3>
                        <p>${new Date()}</p>
                    </div>
                    <div class="cardDegre">
                        <div class="degreDtls">
                            <h1>${forcastList2}°<span>c</span></h1>
                            <p class="feel">Feel like ${data.main.feels_like}°C</p>
                        </div>
                        <img width="170" src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png" alt="">
                    </div>
                    <div class="cardDtls">
                        <h3>${data.weather[0].description}</h3>
                        <div class="partlyBox">
                            <div class="min">🌡️ MIN ${data.main.temp_min}°C</div>
                            <hr id="hr">
                            <div class="max">🌡️ MAX ${data.main.temp_max}°C</div>
                            <hr id="hr">
                            <div class="wind">🌬️ Wind ${data.wind.speed}Km/h</div>
                        </div>
                    </div>`

        // Creat weatherDetail and append html
        let div2 = document.createElement("div")
        div2.classList.add("weatherDetail")

        div2.innerHTML = div2.innerHTML + `

                    <h2>Weather Details</h2>
                    <div class="details">
                        <div class="humidity flex">
                            <p class="name">💧Humidity</p>
                            <p class="value">${data.main.humidity}%</p>
                        </div>
                        <hr>
                        <div class="wind flex">
                            <p class="name">🌬️ Wind Speed</p>
                            <p class="value">${data.wind.speed}Km/h</p>
                        </div>
                        <hr>
                        <div class="visiblity flex">
                            <p class="name">👁 visiblity</p>
                            <p class="value">${data.visibility / 1000}Km</p>
                        </div>
                        <hr>
                        <div class="pressure flex">
                            <p class="name">🗜 Pressure</p>
                            <p class="value">${data.main.pressure}hPa</p>
                        </div>
                        <hr>
                        <div class="sunrise flex">
                            <p class="name">🌅 Sunrise</p>
                            <p class="value">${formatTime(data.sys.sunrise, data.timezone)}</p>
                        </div>
                        <hr>
                        <div class="sunset flex">
                            <p class="name">🌇 Sunset</p>
                            <p class="value">${formatTime(data.sys.sunset, data.timezone)}</p>
                        </div>
                    </div> `

        weatherContent.appendChild(div)
        weatherContent.appendChild(div2)
    }
    weatherData()

    // Forecast api and Dom update
    async function forecastData() {

        let key = '5446a7feb8a32787486a1a6d8e646067'
        let url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${key}&units=metric`
        let response = await fetch(url)
        let data = await response.json()
        console.log(data)

        let forcastList = data.list
        // console.log(forcastList)

        const e1 = forcastList[1];
        const e2 = forcastList[9];
        const e3 = forcastList[17];
        const e4 = forcastList[25];
        const e5 = forcastList[33];
        const e6 = forcastList[39];

        // console.log(e1.weather[0].icon)
        // console.log(e1.main.temp)
        console.log(e1.dt_txt.slice(0, 10))
        // console.log(e2.main.temp_min

        let div3 = document.createElement("div")
        div3.classList.add("forecast")

        div3.innerHTML = div3.innerHTML + `
            
                <div class="forecast">
                    <div class="forecastBox">
                        <p class="week">Today</p>
                        <img width="50" src="https://openweathermap.org/img/wn/${e1.weather[0].icon}@4x.png" alt="">
                        <p class="minmax">${e1.main.temp_min}°C/${e1.main.temp_max}°C</p>
                        <p class="dtls">${e1.weather[0].description}</p>
                    </div>
                    <div class="forecastBox">
                        <p class="week">${e2.dt_txt.slice(0, 10)}</p>
                        <img width="50" src="https://openweathermap.org/img/wn/${e2.weather[0].icon}@4x.png" alt="">
                        <p class="minmax">${e2.main.temp_min}°C/${e2.main.temp_max}°C</p>
                        <p class="dtls">${e2.weather[0].description}</p>
                    </div>
                    <div class="forecastBox">
                        <p class="week">${e3.dt_txt.slice(0, 10)}</p>
                        <img width="50" src="https://openweathermap.org/img/wn/${e3.weather[0].icon}@4x.png" alt="">
                        <p class="minmax">${e3.main.temp_min}°C/${e3.main.temp_max}°C</p>
                        <p class="dtls">${e3.weather[0].description}</p>
                    </div>
                    <div class="forecastBox">
                        <p class="week">${e4.dt_txt.slice(0, 10)}</p>
                        <img width="50" src="https://openweathermap.org/img/wn/${e4.weather[0].icon}@4x.png" alt="">
                        <p class="minmax">${e4.main.temp_min}°C/${e4.main.temp_max}°C</p>
                        <p class="dtls">${e4.weather[0].description}</p>
                    </div>
                    <div class="forecastBox">
                        <p class="week">${e5.dt_txt.slice(0, 10)}</p>
                        <img width="50" src="https://openweathermap.org/img/wn/${e5.weather[0].icon}@4x.png" alt="">
                        <p class="minmax">${e5.main.temp_min}°C/${e5.main.temp_max}°C</p>
                        <p class="dtls">${e5.weather[0].description}</p>
                    </div>
                    <div class="forecastBox">
                        <p class="week">${e6.dt_txt.slice(0, 10)}</p>
                        <img width="50" src="https://openweathermap.org/img/wn/${e6.weather[0].icon}@4x.png" alt="">
                        <p class="minmax"> ${e6.main.temp_min}°C / ${e6.main.temp_max}°C </p>
                        <p class="dtls">${e6.weather[0].description}</p>
                    </div>
                </div>
            `
        box.appendChild(div3)


    }
    forecastData()
})
