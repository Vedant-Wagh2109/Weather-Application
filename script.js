// Maharashtra Districts with their coordinates
const maharashtraDistricts = {
    'Ahmednagar': { lat: 19.0950, lon: 75.7588 },
    'Akola': { lat: 20.7104, lon: 77.0029 },
    'Amravati': { lat: 20.8530, lon: 77.7539 },
    'Aurangabad': { lat: 19.8762, lon: 75.3433 },
    'Beed': { lat: 19.2183, lon: 75.7597 },
    'Bid': { lat: 18.9754, lon: 75.1392 },
    'Bhandara': { lat: 21.1917, lon: 79.2500 },
    'Buldhana': { lat: 20.6644, lon: 76.1744 },
    'Chandrapur': { lat: 19.2683, lon: 79.2987 },
    'Dhule': { lat: 21.0226, lon: 75.2531 },
    'Gadchiroli': { lat: 20.1833, lon: 79.1667 },
    'Gondia': { lat: 21.4442, lon: 80.2029 },
    'Hingoli': { lat: 19.7267, lon: 77.1433 },
    'Jalgaon': { lat: 21.1841, lon: 75.5597 },
    'Jalna': { lat: 19.8428, lon: 75.8789 },
    'Kolhapur': { lat: 16.7050, lon: 74.2414 },
    'Latur': { lat: 18.4088, lon: 76.5078 },
    'Mumbai': { lat: 19.0760, lon: 72.8777 },
    'Nagpur': { lat: 21.1458, lon: 79.0882 },
    'Nanded': { lat: 19.1640, lon: 77.3265 },
    'Nandurbar': { lat: 21.3783, lon: 74.5629 },
    'Nashik': { lat: 19.9975, lon: 73.7898 },
    'Palghar': { lat: 19.6753, lon: 72.7536 },
    'Parbhani': { lat: 19.2683, lon: 76.7597 },
    'Pune': { lat: 18.5204, lon: 73.8567 },
    'Raigad': { lat: 18.5941, lon: 73.4565 },
    'Ratnagiri': { lat: 16.9891, lon: 73.3167 },
    'Sangli': { lat: 16.8554, lon: 74.5745 },
    'Satara': { lat: 17.6869, lon: 73.9299 },
    'Sindhudurg': { lat: 16.3882, lon: 73.9754 },
    'Solapur': { lat: 17.6749, lon: 75.9064 },
    'Thane': { lat: 19.2183, lon: 72.9781 },
    'Usmanabad': { lat: 18.1508, lon: 76.6569 },
    'Wardha': { lat: 20.7476, lon: 78.6062 },
    'Washim': { lat: 20.1032, lon: 76.9729 },
    'Yavatmal': { lat: 20.3889, lon: 78.1344 }
};

// OpenWeatherMap API Key (Free tier)
const API_KEY = 'a09124da58a11e63c84db1ca55a8a844';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

// Sample weather data (fallback)
const sampleWeatherData = {
    'Pune': { temp: 28, condition: 'Sunny', humidity: 55, windSpeed: 12, pressure: 1013, icon: 'sun' },
    'Mumbai': { temp: 31, condition: 'Humid', humidity: 78, windSpeed: 15, pressure: 1012, icon: 'cloud-sun' },
    'Nagpur': { temp: 35, condition: 'Hot', humidity: 48, windSpeed: 10, pressure: 1014, icon: 'sun' },
    'Aurangabad': { temp: 32, condition: 'Clear', humidity: 42, windSpeed: 8, pressure: 1015, icon: 'sun' },
    'Nashik': { temp: 29, condition: 'Partly Cloudy', humidity: 58, windSpeed: 11, pressure: 1013, icon: 'cloud' },
    'Solapur': { temp: 34, condition: 'Hot', humidity: 50, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Satara': { temp: 26, condition: 'Cool', humidity: 65, windSpeed: 14, pressure: 1012, icon: 'cloud' },
    'Sangli': { temp: 30, condition: 'Sunny', humidity: 52, windSpeed: 10, pressure: 1013, icon: 'sun' },
    'Kolhapur': { temp: 28, condition: 'Cloudy', humidity: 62, windSpeed: 13, pressure: 1012, icon: 'cloud' },
    'Ratnagiri': { temp: 29, condition: 'Humid', humidity: 75, windSpeed: 16, pressure: 1011, icon: 'cloud-sun' },
    'Sindhudurg': { temp: 27, condition: 'Coastal Breeze', humidity: 72, windSpeed: 18, pressure: 1010, icon: 'cloud' },
    'Thane': { temp: 32, condition: 'Humid', humidity: 76, windSpeed: 14, pressure: 1012, icon: 'cloud-sun' },
    'Palghar': { temp: 30, condition: 'Partly Cloudy', humidity: 68, windSpeed: 12, pressure: 1012, icon: 'cloud' },
    'Raigad': { temp: 28, condition: 'Pleasant', humidity: 64, windSpeed: 13, pressure: 1013, icon: 'cloud-sun' },
    'Ahmednagar': { temp: 33, condition: 'Clear', humidity: 45, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Dhule': { temp: 36, condition: 'Very Hot', humidity: 40, windSpeed: 7, pressure: 1015, icon: 'sun' },
    'Nandurbar': { temp: 34, condition: 'Hot', humidity: 44, windSpeed: 8, pressure: 1014, icon: 'sun' },
    'Jalgaon': { temp: 32, condition: 'Clear', humidity: 48, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Buldhana': { temp: 33, condition: 'Sunny', humidity: 46, windSpeed: 8, pressure: 1014, icon: 'sun' },
    'Akola': { temp: 34, condition: 'Hot', humidity: 49, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Washim': { temp: 32, condition: 'Clear', humidity: 47, windSpeed: 8, pressure: 1014, icon: 'sun' },
    'Yavatmal': { temp: 33, condition: 'Sunny', humidity: 50, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Wardha': { temp: 31, condition: 'Partly Cloudy', humidity: 52, windSpeed: 10, pressure: 1013, icon: 'cloud' },
    'Chandrapur': { temp: 32, condition: 'Warm', humidity: 54, windSpeed: 10, pressure: 1013, icon: 'cloud-sun' },
    'Gondia': { temp: 30, condition: 'Cloudy', humidity: 58, windSpeed: 11, pressure: 1013, icon: 'cloud' },
    'Bhandara': { temp: 29, condition: 'Pleasant', humidity: 60, windSpeed: 11, pressure: 1013, icon: 'cloud' },
    'Gadchiroli': { temp: 28, condition: 'Cool', humidity: 64, windSpeed: 12, pressure: 1012, icon: 'cloud' },
    'Amravati': { temp: 33, condition: 'Hot', humidity: 51, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Latur': { temp: 35, condition: 'Very Hot', humidity: 43, windSpeed: 7, pressure: 1015, icon: 'sun' },
    'Parbhani': { temp: 33, condition: 'Clear', humidity: 44, windSpeed: 8, pressure: 1015, icon: 'sun' },
    'Hingoli': { temp: 34, condition: 'Hot', humidity: 45, windSpeed: 8, pressure: 1014, icon: 'sun' },
    'Nanded': { temp: 32, condition: 'Sunny', humidity: 48, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Jalna': { temp: 31, condition: 'Clear', humidity: 49, windSpeed: 9, pressure: 1014, icon: 'sun' },
    'Beed': { temp: 34, condition: 'Hot', humidity: 46, windSpeed: 8, pressure: 1015, icon: 'sun' },
    'Bid': { temp: 33, condition: 'Clear', humidity: 47, windSpeed: 8, pressure: 1014, icon: 'sun' },
    'Usmanabad': { temp: 32, condition: 'Sunny', humidity: 48, windSpeed: 9, pressure: 1014, icon: 'sun' }
};

// Sample forecast data
const sampleForecast = [
    { day: 'Tue', temp: '21/30°', condition: 'Sunny', icon: 'sun' },
    { day: 'Wed', temp: '21/29°', condition: 'Cloudy', icon: 'cloud' },
    { day: 'Thu', temp: '20/33°', condition: 'Cloudy', icon: 'cloud' },
    { day: 'Fri', temp: '22/36°', condition: 'Rainy', icon: 'rain' },
    { day: 'Sat', temp: '19/28°', condition: 'Sunny', icon: 'sun' }
];
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationEl = document.getElementById('location');
const dateEl = document.getElementById('date');
const temperatureEl = document.getElementById('temperature');
const weatherTypeEl = document.getElementById('weatherType');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');
const pressureEl = document.getElementById('pressure');
const forecastContainer = document.getElementById('forecastContainer');
const iconEl = document.getElementById('icon');
const addCityBtn = document.getElementById('addCityBtn');
const districtLabel = document.getElementById('currentDistrictLabel');

// Initialize app
let currentCity = 'Pune';

function initializeApp() {
    // Check if a district was selected from the districts page
    const selectedDistrict = localStorage.getItem('selectedDistrict');
    if (selectedDistrict) {
        currentCity = selectedDistrict;
        localStorage.removeItem('selectedDistrict'); // Clear the selection
    }

    updateWeather(currentCity);
    districtLabel.textContent = currentCity;
    setupEventListeners();
    updateDate();
    setInterval(updateDate, 60000); // Update date every minute
}

function setupEventListeners() {
    addCityBtn.addEventListener('click', () => {
        window.location.href = 'districts.html';
    });
    
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
}

function handleSearch() {
    const input = searchInput.value.trim();
    if (input) {
        // Convert to lowercase for comparison
        const lowerInput = input.toLowerCase();
        
        // Find matching district (case-insensitive)
        const matchedDistrict = Object.keys(sampleWeatherData).find(
            district => district.toLowerCase() === lowerInput
        );
        
        if (matchedDistrict) {
            currentCity = matchedDistrict;
            districtLabel.textContent = matchedDistrict;
            updateWeather(matchedDistrict);
            searchInput.value = '';
        } else {
            alert('District not found. Available Maharashtra Districts:\n\n' + Object.keys(sampleWeatherData).join(', '));
        }
    }
}

function updateWeather(city) {
    const coords = maharashtraDistricts[city];
    
    if (!coords) return;

    // Show loading state
    temperatureEl.textContent = '...°';
    weatherTypeEl.textContent = 'Loading...';
    
    // Fetch real weather data from OpenWeatherMap
    fetchWeatherData(coords.lat, coords.lon, city);
}

async function fetchWeatherData(lat, lon, cityName) {
    try {
        const response = await fetch(
            `${API_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        
        if (!response.ok) {
            throw new Error('Weather data not available');
        }
        
        const data = await response.json();
        
        // Update UI with real data
        locationEl.textContent = cityName;
        districtLabel.textContent = cityName;
        temperatureEl.textContent = Math.round(data.main.temp) + '°';
        weatherTypeEl.textContent = data.weather[0].main;
        humidityEl.textContent = data.main.humidity + '%';
        windSpeedEl.textContent = Math.round(data.wind.speed * 3.6) + ' km/h'; // m/s to km/h
        pressureEl.textContent = data.main.pressure + ' mb';
        
        // Update weather icon based on condition
        updateWeatherIconByCondition(data.weather[0].main);
        
        // Fetch forecast
        fetchForecastData(lat, lon);
    } catch (error) {
        console.error('Error fetching weather:', error);
        // Fallback to sample data
        useSampleData(cityName);
    }
}

async function fetchForecastData(lat, lon) {
    try {
        const response = await fetch(
            `${FORECAST_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        
        if (!response.ok) {
            throw new Error('Forecast data not available');
        }
        
        const data = await response.json();
        
        // Process forecast data (5 days)
        const forecastList = data.list;
        const dailyForecasts = [];
        
        for (let i = 0; i < forecastList.length; i += 8) { // Every 24 hours
            if (dailyForecasts.length >= 5) break;
            
            const forecast = forecastList[i];
            const date = new Date(forecast.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            
            dailyForecasts.push({
                day: dayName,
                temp: `${Math.round(forecast.main.temp_min)}/${Math.round(forecast.main.temp_max)}°`,
                condition: forecast.weather[0].main,
                icon: getWeatherIconType(forecast.weather[0].main)
            });
        }
        
        updateForecastUI(dailyForecasts);
    } catch (error) {
        console.error('Error fetching forecast:', error);
        // Use sample forecast as fallback
        updateForecast();
    }
}

function updateWeatherIconByCondition(condition) {
    let iconType = 'sun';
    
    const conditionLower = condition.toLowerCase();
    if (conditionLower.includes('cloud')) {
        iconType = 'cloud';
    } else if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
        iconType = 'rain';
    } else if (conditionLower.includes('thunder')) {
        iconType = 'rain';
    } else if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
        iconType = 'sun';
    } else if (conditionLower.includes('overcast')) {
        iconType = 'cloud';
    }
    
    updateWeatherIcon(iconType);
}

function getWeatherIconType(condition) {
    const conditionLower = condition.toLowerCase();
    if (conditionLower.includes('cloud')) {
        return 'cloud';
    } else if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
        return 'rain';
    } else if (conditionLower.includes('thunder')) {
        return 'rain';
    }
    return 'sun';
}

function useSampleData(cityName) {
    const sampleData = sampleWeatherData[cityName];
    if (sampleData) {
        locationEl.textContent = cityName;
        districtLabel.textContent = cityName;
        temperatureEl.textContent = sampleData.temp + '°';
        weatherTypeEl.textContent = sampleData.condition;
        humidityEl.textContent = sampleData.humidity + '%';
        windSpeedEl.textContent = sampleData.windSpeed + ' km/h';
        pressureEl.textContent = sampleData.pressure + ' mb';
        updateWeatherIcon(sampleData.icon);
        updateForecast();
    }
}

function updateForecastUI(forecasts) {
    forecastContainer.innerHTML = '';
    
    forecasts.forEach(day => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-day">${day.day}</div>
            <div class="forecast-icon">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    ${getIconSVG(day.icon)}
                </svg>
            </div>
            <div class="forecast-temp">${day.temp}</div>
            <div class="forecast-desc">${day.condition}</div>
        `;
        forecastContainer.appendChild(card);
    });
}

function updateWeatherIcon(iconType) {
    let svgContent = '';

    switch(iconType) {
        case 'sun':
            svgContent = `
                <circle cx="50" cy="50" r="20" fill="#FFD700"/>
                <line x1="50" y1="15" x2="50" y2="5" stroke="#FFD700" stroke-width="2"/>
                <line x1="50" y1="85" x2="50" y2="95" stroke="#FFD700" stroke-width="2"/>
                <line x1="85" y1="50" x2="95" y2="50" stroke="#FFD700" stroke-width="2"/>
                <line x1="15" y1="50" x2="5" y2="50" stroke="#FFD700" stroke-width="2"/>
                <line x1="75" y1="25" x2="82" y2="18" stroke="#FFD700" stroke-width="2"/>
                <line x1="25" y1="75" x2="18" y2="82" stroke="#FFD700" stroke-width="2"/>
                <line x1="75" y1="75" x2="82" y2="82" stroke="#FFD700" stroke-width="2"/>
                <line x1="25" y1="25" x2="18" y2="18" stroke="#FFD700" stroke-width="2"/>
            `;
            break;
        case 'cloud':
            svgContent = `
                <path d="M 20 50 Q 20 60 30 60 L 70 60 Q 80 60 80 50 Q 80 43 75 40 Q 73 30 60 30 Q 53 20 40 20 Q 25 20 20 30 Q 15 35 15 45 Q 15 55 25 60 Z" fill="#FFFFFF"/>
            `;
            break;
        case 'cloud-sun':
            svgContent = `
                <circle cx="30" cy="25" r="12" fill="#FFD700" opacity="0.8"/>
                <path d="M 25 45 Q 25 55 35 55 L 65 55 Q 75 55 75 45 Q 75 38 70 35 Q 68 25 55 25 Q 48 15 35 15 Q 20 15 15 25 Q 10 30 10 40 Q 10 50 20 55 Z" fill="#FFFFFF"/>
            `;
            break;
        case 'rain':
            svgContent = `
                <path d="M 20 40 Q 20 50 30 50 L 70 50 Q 80 50 80 40 Q 80 33 75 30 Q 73 20 60 20 Q 53 10 40 10 Q 25 10 20 20 Q 15 25 15 35 Q 15 45 25 50 Z" fill="#FFFFFF"/>
                <line x1="30" y1="60" x2="25" y2="70" stroke="#87CEEB" stroke-width="2"/>
                <line x1="50" y1="60" x2="45" y2="70" stroke="#87CEEB" stroke-width="2"/>
                <line x1="70" y1="60" x2="65" y2="70" stroke="#87CEEB" stroke-width="2"/>
            `;
            break;
        default:
            svgContent = `
                <circle cx="50" cy="50" r="20" fill="#FFD700"/>
            `;
    }

    iconEl.innerHTML = svgContent;
}

function updateForecast() {
    forecastContainer.innerHTML = '';
    
    sampleForecast.forEach(day => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-day">${day.day}</div>
            <div class="forecast-icon">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    ${getIconSVG(day.icon)}
                </svg>
            </div>
            <div class="forecast-temp">${day.temp}</div>
            <div class="forecast-desc">${day.condition}</div>
        `;
        forecastContainer.appendChild(card);
    });
}

function getIconSVG(iconType) {
    const icons = {
        sun: '<circle cx="50" cy="50" r="20" fill="#FFD700"/><line x1="50" y1="15" x2="50" y2="5" stroke="#FFD700" stroke-width="2"/><line x1="85" y1="50" x2="95" y2="50" stroke="#FFD700" stroke-width="2"/><line x1="75" y1="25" x2="82" y2="18" stroke="#FFD700" stroke-width="2"/>',
        cloud: '<path d="M 20 50 Q 20 60 30 60 L 70 60 Q 80 60 80 50 Q 80 43 75 40 Q 73 30 60 30 Q 53 20 40 20 Q 25 20 20 30 Q 15 35 15 45 Q 15 55 25 60 Z" fill="#FFFFFF"/>',
        rain: '<path d="M 20 40 Q 20 50 30 50 L 70 50 Q 80 50 80 40 Q 80 33 75 30 Q 73 20 60 20 Q 53 10 40 10 Q 25 10 20 20 Q 15 25 15 35 Q 15 45 25 50 Z" fill="#FFFFFF"/><line x1="30" y1="60" x2="25" y2="70" stroke="#87CEEB" stroke-width="2"/><line x1="50" y1="60" x2="45" y2="70" stroke="#87CEEB" stroke-width="2"/><line x1="70" y1="60" x2="65" y2="70" stroke="#87CEEB" stroke-width="2"/>'
    };
    return icons[iconType] || icons.sun;
}

function updateDate() {
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    dateEl.textContent = today;
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);
