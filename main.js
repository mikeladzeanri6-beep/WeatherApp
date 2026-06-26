const searchBtn = document.querySelector('.searchBtn');
const cityInput = document.querySelector('.cityInput');
const unitSelect = document.querySelector('.unitSelect');
const cityname = document.getElementById('cityName');
const country = document.getElementById('country');
const temp = document.getElementById('temp');
const tempUnit = document.getElementById('tempUnit');
const description = document.getElementById('description');
const windSpeed = document.getElementById('windSpeed');
const apikey = "8a8a357f1ba2979dd81ed791437d5758";

let currentCity = ''; 

const getinfo = async (cityName) => {
   
    const unitsb = unitSelect.value; 
    
   
    let unitSymbol = '°C';
    if (unitsb === 'imperial') unitSymbol = '°F';
    if (unitsb === 'standard') unitSymbol = 'K';

    try {
        
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=${unitsb}&appid=${apikey}`);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch data with status ${response.status}`);
        }

        const data = await response.json();
        console.log(data);

       
        cityname.textContent = data.name;
        country.textContent = data.sys.country;
        temp.textContent = data.main.temp.toFixed(0);
        tempUnit.textContent = unitSymbol;  
        description.textContent = data.weather[0].description;
        windSpeed.textContent = data.wind.speed;
        currentCity = cityName;

    } catch (error) {
         cityname.textContent = 'not found';
         country.textContent = '';
        temp.textContent = '';
        tempUnit.textContent = unitSymbol;  
        description.textContent ='';
        windSpeed.textContent = '';
        currentCity = cityName;
        console.log("Error:", error);
    }  
}

  
searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        getinfo(city);
    }
});


unitSelect.addEventListener('change', () => {
    if (currentCity) {
        getinfo(currentCity);
    }
});


