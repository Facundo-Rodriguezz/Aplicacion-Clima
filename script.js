const urlBase= `https://api.openweathermap.org/data/2.5/weather`;
const API_KEY = '7d559a47d7d1820527fba5a458088634';
const diffkelvin = 273.15;

document.getElementById('searchButton').addEventListener('click', ()=>{
    const city = document.getElementById('cityInput').value;
    if(city){
        fetchWeather(city);
        // llamar a la API para que nos de la informacion del clima
        
    }else{
        alert('Por favor ingresa el nombre de una ciudad');
    }
});

function fetchWeather(city){
    fetch(`${urlBase}?q=${city}&appid=${API_KEY}&lang=es`)
    .then(data => data.json())
    .then(data => showWeatherData(data))

}
function showWeatherData(data){
    const divResponseData = document.getElementById('responseData');
    divResponseData.innerHTML = '';
    const cityName = data.name;
    const country = data.sys.country;
    const temp = Math.round(data.main.temp - diffkelvin);
    const description = data.weather[0].description;
    const humidity = data.main.humidity;
    const windSpeed = Math.round(data.wind.speed * 3.6);
    const icon = data.weather[0].icon;

    const cityInfo = document.createElement('h2');
    cityInfo.textContent = `${cityName}, ${country}`;

    const tempInfo = document.createElement('p');
    tempInfo.innerHTML = `La Temperatura es: ${temp} &#8451;`;
    
    const descInfo = document.createElement('p');
    descInfo.textContent = `Descripcion: ${description}`;
    
    const humidityInfo = document.createElement('p');
    humidityInfo.textContent = `Humedad: ${humidity}%`;
   
    const windInfo = document.createElement('p');
    windInfo.textContent = `La velocidad del viento es: ${windSpeed} km/h`;
    
    const iconImg = document.createElement('img');
    iconImg.src = `https://openweathermap.org/img/wn/${icon}@2x.png`

    divResponseData.appendChild(cityInfo);
    divResponseData.appendChild(iconImg);
    divResponseData.appendChild(tempInfo);
    divResponseData.appendChild(descInfo);
    divResponseData.appendChild(humidityInfo);
    divResponseData.appendChild(windInfo);



}