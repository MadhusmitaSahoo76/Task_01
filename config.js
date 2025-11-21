// ========================================
// API CONFIGURATION FILE
// ========================================
// Optional: Use this file to separate your API configuration
// This makes it easier to manage API keys and endpoints

const CONFIG = {
    // OpenWeatherMap API Configuration
    API_KEY: '8c1bd6cf169df15ebe1b1f4e33aaaea9', // Replace with your actual API key
    API_URL: 'https://api.openweathermap.org/data/2.5/weather',
    
    // Default Settings
    DEFAULT_CITY: 'London',
    UNITS: 'metric', // metric (Celsius) or imperial (Fahrenheit)
    LANGUAGE: 'en',  // Language code for API responses
    
    // Popular Cities for Quick Access
    POPULAR_CITIES: [
        'London',
        'New York',
        'Tokyo',
        'Paris',
        'Dubai',
        'Sydney'
    ],
    
    // App Settings
    APP_SETTINGS: {
        AUTO_UPDATE_INTERVAL: 600000, // 10 minutes in milliseconds
        ERROR_DISPLAY_TIME: 5000,     // 5 seconds
        ENABLE_GEOLOCATION: true,
        CACHE_DURATION: 300000        // 5 minutes cache
    },
    
    // Theme Settings
    THEME: {
        PRIMARY_COLOR: '#667eea',
        SECONDARY_COLOR: '#764ba2',
        ACCENT_COLOR: '#f093fb'
    }
};

// Export configuration (if using modules)
// export default CONFIG;

// Make CONFIG available globally
window.APP_CONFIG = CONFIG;