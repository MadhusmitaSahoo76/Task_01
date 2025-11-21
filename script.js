// ========================================
// API CONFIGURATION
// ========================================
const API_KEY = '8c1bd6cf169df15ebe1b1f4e33aaaea9'; // Replace with your OpenWeatherMap API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// ========================================
// WEATHER ICON MAPPING
// ========================================
function getWeatherIcon(code, isDayTime = true) {
    // Thunderstorm
    if (code >= 200 && code < 300) return '⛈️';
    
    // Drizzle
    if (code >= 300 && code < 400) return '🌦️';
    
    // Rain
    if (code >= 500 && code < 600) return '🌧️';
    
    // Snow
    if (code >= 600 && code < 700) return '❄️';
    
    // Atmosphere (fog, mist, etc.)
    if (code >= 700 && code < 800) return '🌫️';
    
    // Clear
    if (code === 800) return isDayTime ? '☀️' : '🌙';
    
    // Clouds
    if (code === 801) return isDayTime ? '🌤️' : '☁️';
    if (code === 802) return '⛅';
    if (code > 802) return '☁️';
    
    return '🌤️';
}

// ========================================
// WEATHER ANIMATION
// ========================================
function getWeatherAnimation(code) {
    if (code >= 200 && code < 300) return '⚡'; // Thunderstorm
    if (code >= 500 && code < 600) return '💧'; // Rain
    if (code >= 600 && code < 700) return '❄️'; // Snow
    if (code === 800) return '✨'; // Clear
    return '';
}

// ========================================
// MAIN WEATHER FETCHING FUNCTION
// ========================================
async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const weatherInfo = document.getElementById('weatherInfo');

    // Show loading state
    loading.style.display = 'block';
    error.style.display = 'none';
    weatherInfo.style.display = 'none';

    try {
        const response = await fetch(
            `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your configuration.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again.');
            }
        }

        const data = await response.json();
        displayWeather(data);
        
    } catch (err) {
        showError(err.message);
    } finally {
        loading.style.display = 'none';
    }
}

// ========================================
// DISPLAY WEATHER DATA
// ========================================
function displayWeather(data) {
    const weatherInfo = document.getElementById('weatherInfo');
    
    // Check if it's daytime
    const currentTime = Math.floor(Date.now() / 1000);
    const isDayTime = currentTime >= data.sys.sunrise && currentTime < data.sys.sunset;
    
    // Location Information
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('country').textContent = data.sys.country;
    
    // Date and Time
    const now = new Date();
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('time').textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Weather Icon and Animation
    const weatherCode = data.weather[0].id;
    document.getElementById('weatherIcon').textContent = getWeatherIcon(weatherCode, isDayTime);
    document.getElementById('weatherAnimation').textContent = getWeatherAnimation(weatherCode);
    
    // Temperature
    document.getElementById('temperature').textContent = Math.round(data.main.temp);
    
    // Description
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('feelsLikeMain').textContent = Math.round(data.main.feels_like);
    
    // Weather Stats
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
    
    // Visibility
    const visibilityKm = (data.visibility / 1000).toFixed(1);
    document.getElementById('visibility').textContent = `${visibilityKm} km`;
    
    // Sunrise and Sunset
    document.getElementById('sunrise').textContent = formatTime(data.sys.sunrise);
    document.getElementById('sunset').textContent = formatTime(data.sys.sunset);
    
    // Temperature Range
    document.getElementById('tempMin').textContent = Math.round(data.main.temp_min);
    document.getElementById('tempMax').textContent = Math.round(data.main.temp_max);
    
    // Show weather card with animation
    weatherInfo.style.display = 'block';
    
    // Update background based on weather
    updateBackground(weatherCode, isDayTime);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Format Unix timestamp to readable time
function formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Show error message
function showError(message) {
    const error = document.getElementById('error');
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    error.style.display = 'block';
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        error.style.display = 'none';
    }, 5000);
}

// Update background based on weather conditions
function updateBackground(weatherCode, isDayTime) {
    const body = document.body;
    
    // Remove existing weather classes
    body.classList.remove('sunny', 'rainy', 'cloudy', 'night', 'snowy');
    
    // Add appropriate class based on weather
    if (!isDayTime) {
        body.classList.add('night');
    } else if (weatherCode === 800) {
        body.classList.add('sunny');
    } else if (weatherCode >= 600 && weatherCode < 700) {
        body.classList.add('snowy');
    } else if (weatherCode >= 500 && weatherCode < 600) {
        body.classList.add('rainy');
    } else if (weatherCode > 800) {
        body.classList.add('cloudy');
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

// Search on Enter key press
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

// ========================================
// INITIALIZATION
// ========================================
window.onload = function() {
    // Try to get user's location weather automatically
    getWeatherByLocation();
    
    // Update time every second
    setInterval(updateTime, 1000);
};

// Update current time display
function updateTime() {
    const timeElement = document.getElementById('time');
    if (timeElement && timeElement.textContent) {
        const now = new Date();
        timeElement.textContent = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
}

// ========================================
// GEOLOCATION FEATURE
// ========================================
function getWeatherByLocation() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }

    const loading = document.getElementById('loading');
    loading.style.display = 'block';

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            
            try {
                const response = await fetch(
                    `${API_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
                );
                
                if (!response.ok) {
                    throw new Error('Failed to get weather for your location');
                }

                const data = await response.json();
                document.getElementById('cityInput').value = data.name;
                displayWeather(data);
                
            } catch (err) {
                showError(err.message);
            } finally {
                loading.style.display = 'none';
            }
        },
        (error) => {
            loading.style.display = 'none';
            if (error.code === error.PERMISSION_DENIED) {
                showError('Location access denied. Please enable location services.');
            } else if (error.code === error.POSITION_UNAVAILABLE) {
                showError('Location information unavailable.');
            } else if (error.code === error.TIMEOUT) {
                showError('Location request timed out.');
            } else {
                showError('Unable to access your location.');
            }
        },
        {
            timeout: 10000,
            maximumAge: 60000
        }
    );
}

// Console welcome message
console.log('%c🌤️ WeatherNow - Worldwide Weather', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cExplore weather in 200,000+ cities worldwide', 'font-size: 14px; color: #764ba2;');
console.log('%cDeveloped with ❤️', 'font-size: 12px; color: #666;');