const statusText = document.getElementById("status");
const rainContainer = document.getElementById("rain");
const cloudContainer = document.getElementById("clouds");
const starsContainer = document.getElementById("stars");
let sunriseTime = null;
let sunsetTime = null;

const API_KEY = "0e59a3255eaf08927f90272240d2969e";
let CITY = "Ahmedabad";
let currentWeather = "Clear";
let currentTemp = "--";
let currentHumidity = "--";
let currentWind = "--";


async function updateWeather(){
    try{
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&appid=${API_KEY}`
        );

        const data = await response.json();
        console.log(data);
        currentWeather = data.weather[0].main;
        currentTemp = data.main.temp;
        currentHumidity = data.main.humidity;
        currentWind = data.wind.speed;
        sunriseTime = data.sys.sunrise*1000;
        sunsetTime = data.sys.sunset*1000;
        applyWeatherTheme(weather);
    }

    catch(error){
        statusText.innerText = "⚠️ Weather data not available";
    }
}

function updateClock(){
    const now = new Date();
    const time = now.toLocaleTimeString();
    statusText.innerText = 
    `⏰ ${time}\n` +
    `🌦️ ${currentWeather}\n` +
    `🌡️ Temp: ${currentTemp}°C\n` +
    `💧 Humidity: ${currentHumidity}%\n` +
    `🌬️ Wind: ${currentWind} m/s`;

    applyTimeTheme(now.getHours());
}

function applyTimeTheme(hours){
    if (!sunriseTime || !sunsetTime) return;
    if (hours >= sunriseTime && hours < sunsetTime) {
    document.body.style.background =
      "linear-gradient(#87ceeb, #ffffff)";
    toggleStars(false);
    } 
    else {
    document.body.style.background =
      "linear-gradient(#0f2027, #203a43, #2c5364)";
    toggleStars(true);
  }
    
}

function createRain(){
    rainContainer.innerHTML="";
    for (let i=0; i<100; i++){
        const drop = document.createElement("div");
        drop.className = "raindrop";

        drop.style.left = Math.random()*window.innerWidth+"px";
        drop.style.animationDuration = (Math.random() * 0.5 + 0.5) + "s";
        drop.style.opacity = Math.random();

        rainContainer.appendChild(drop);
    }
}

function toggleRain(show){
    if (show){
        createRain();
    } else {
        rainContainer.innerHTML="";
    }
}

function applyWeatherTheme(weather){
    if (weather==="Rain") {
        document.body.style.filter = "brightness(0.8)";
        toggleClouds(true);
        toggleRain(true);
    }
    else if (weather==="Clouds"){
        document.body.style.filter = "brightness(0.9)";
        toggleRain(false);
        toggleClouds(true);
    }
    else{
        document.body.style.filter = "brightness(1)";
        toggleRain(false);
        toggleClouds(false);
    }
}

function createClouds(){
    cloudContainer.innerHTML="";

    for (let i=0; i<5; i++){
        const cloud = document.createElement("div");
        cloud.className = "cloud";

        cloud.style.top = Math.random()*40+"%";
        cloud.style.animationDuration = (30+Math.random()*20) + "s";
        cloud.style.opacity = Math.random*0.5+0.3;

        cloudContainer.appendChild(cloud);
    }
}

function toggleClouds(show){
    if (show){
        createClouds();
    } else {
        cloudContainer.innerHTML="";
    }
}

function createStars(){
    starsContainer.innerHTML="";

    for (let i=0; i<100; i++){
        const star = document.createElement("div");
        star.className = "star";

        star.style.left=Math.random()*window.innerWidth+"px";
        star.style.top = Math.random()*window.innerHeight+"px";
        star.style.opacity = Math.random();

        starsContainer.appendChild(star);
    }
}

function toggleStars(show){
    if (show){
        createStars();
    } else {
        starsContainer.innerHTML="";
    }
}

function changeCity(){
    const input = document.getElementById("cityInput").value;
    if (input){
        CITY = input;
        updateWeather();
    }
}

updateClock();
updateWeather();

setInterval(updateClock, 1000);        // every second
setInterval(updateWeather, 600000);    // every 10 minutes
// applyWeatherTheme("Rain");


// 0e59a3255eaf08927f90272240d2969e