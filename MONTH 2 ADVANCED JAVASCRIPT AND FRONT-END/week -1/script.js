const API_KEY = '304c547532fc44df90c64748251104'; // Your WeatherAPI key
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherContainer = document.getElementById('weather-container');
const errorContainer = document.getElementById('error-container');
// Add loading state
let isLoading = false;

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherData(city);
    } else {
        showError('Please enter a city name');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeatherData(city);
        } else {
            showError('Please enter a city name');
        }
    }
});

async function fetchWeatherData(city) {
    if (isLoading) return;
    
    try {
        isLoading = true;
        searchBtn.disabled = true;
        searchBtn.textContent = 'Loading...';
        
        const response = await fetch(
            `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
        );
        
        if (!response.ok) {
            if (response.status === 400) {
                throw new Error('City not found. Please check the spelling or try a different city.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your WeatherAPI key.');
            } else {
                throw new Error('An error occurred. Please try again later.');
            }
        }
        
        const data = await response.json();
        updateWeatherUI(data);
        hideError(); // Hide any previous errors when successful
    } catch (error) {
        showError(error.message);
    } finally {
        isLoading = false;
        searchBtn.disabled = false;
        searchBtn.textContent = 'Search';
    }
}

function updateWeatherUI(data) {
    // Update with WeatherAPI.com structure
    document.getElementById('city-name').textContent = `${data.location.name}, ${data.location.country}`;
    document.getElementById('temp').textContent = Math.round(data.current.temp_c);
    document.getElementById('humidity').textContent = data.current.humidity;
    document.getElementById('wind').textContent = Math.round(data.current.wind_kph);
    document.getElementById('weather-description').textContent = data.current.condition.text;
    
    // Update weather icon
    const iconElement = document.getElementById('weather-icon');
    if (iconElement) {
        iconElement.src = `https:${data.current.condition.icon}`;
        iconElement.alt = data.current.condition.text;
    }
    
    // Show the weather container if it was hidden
    if (weatherContainer) {
        weatherContainer.style.display = 'block';
    }
}

function showError(message) {
    // Using a dedicated error container instead of alert for better UX
    if (errorContainer) {
        errorContainer.textContent = message;
        errorContainer.style.display = 'block';
    } else {
        // Fallback to alert if error container doesn't exist
        alert(message);
    }
    
    // Hide weather data if there's an error
    if (weatherContainer) {
        weatherContainer.style.display = 'none';
    }
}

function hideError() {
    if (errorContainer) {
        errorContainer.style.display = 'none';
    }
}