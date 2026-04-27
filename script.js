const inputbox = document.querySelector('.input-box');
const searchbtn = document.querySelector('#searchbtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById("humidity");
const wind_speed = document.getElementById("wind-speed");
const weather_body = document.querySelector('.weather-body');

async function checkweather(city) {
    const api_key = "9c8ab49d8881d367abb59216e55d52b6";
    const url ='https://api.openweathermap.org/data/2.5/weather?id=${city}&appid=${api_key}';
    const weather_data = await fetch(url).then(response => response.json());


// weather_body.style.display = "flex";
    temperature.innerHTML = '${Math.round(weather_data.main.temp - 273.15)}°C';
description.innerHTML = '${weather_data.weather[0].description}';
humidity.innerHTML = '${weather_data.main.humidity}%';
wind_speed.innerHTML = '${weather_data.wind.speed}km/h';
switch(weather_data.weather[0].main){
    case 'Clouds':
        weather_img.src = "assets/clouds.png";
        break;
    case 'Clear':
        weather_img.src = "assets/clear.png";   
        break;  
    case 'Rain':
        weather_img.src = "assets/rain.png";   
        break;
    case 'Snow':
        weather_img.src = "assets/snow.png";   
        break;  
    case 'Mist':
        weather_img.src = "assets/mist.png";   
        break;  


}
searchbtn.addEventListener("click", () => {
    checkweather(inputbox.value);

})};