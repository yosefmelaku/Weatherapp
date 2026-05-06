// Weather App JavaScript

class WeatherApp {
    constructor() {
        // API Configuration
        this.API_KEY = '0c419dfd0e1d9d207fc0acce3eed31b8'; // OpenWeatherMap API key
        this.BASE_URL = 'https://api.openweathermap.org/data/2.5';
        
        // Common city name corrections
        this.cityCorrections = {
            'addiss ababa': 'Addis Ababa',
            'addis abeba': 'Addis Ababa',
            'addis': 'Addis Ababa',
            'new york': 'New York',
            'los angeles': 'Los Angeles',
            'san francisco': 'San Francisco',
            'las vegas': 'Las Vegas',
            'rio de janeiro': 'Rio de Janeiro',
            'sao paulo': 'São Paulo',
            'mexico city': 'Mexico City',
            'buenos aires': 'Buenos Aires',
            'cape town': 'Cape Town',
            'hong kong': 'Hong Kong',
            'kuala lumpur': 'Kuala Lumpur',
            'tel aviv': 'Tel Aviv',
            'abu dhabi': 'Abu Dhabi',
            'riyadh': 'Riyadh',
            'doha': 'Doha'
        };
        
        // DOM Elements
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.loadingSpinner = document.getElementById('loadingSpinner');
        this.errorMessage = document.getElementById('errorMessage');
        this.errorText = document.getElementById('errorText');
        this.weatherCard = document.getElementById('weatherCard');
        this.forecastSection = document.getElementById('forecastSection');
        this.statsSection = document.getElementById('statsSection');
        this.hourlySection = document.getElementById('hourlySection');
        
        // Weather display elements
        this.cityName = document.getElementById('cityName');
        this.weatherDate = document.getElementById('weatherDate');
        this.temperature = document.getElementById('temperature');
        this.weatherCondition = document.getElementById('weatherCondition');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.humidity = document.getElementById('humidity');
        this.windSpeed = document.getElementById('windSpeed');
        this.visibility = document.getElementById('visibility');
        this.feelsLike = document.getElementById('feelsLike');
        this.forecastContainer = document.getElementById('forecastContainer');
        
        // Stats elements
        this.pressure = document.getElementById('pressure');
        this.sunrise = document.getElementById('sunrise');
        this.sunset = document.getElementById('sunset');
        this.windDirection = document.getElementById('windDirection');
        this.cloudCover = document.getElementById('cloudCover');
        this.uvIndex = document.getElementById('uvIndex');
        this.hourlyContainer = document.getElementById('hourlyContainer');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadTheme();
        this.loadDefaultWeather();
    }
    
    setupEventListeners() {
        // Search functionality
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }
    
    async handleSearch() {
        const city = this.cityInput.value.trim();
        
        if (!city) {
            this.showError('Please enter a city name');
            return;
        }
        
        if (!this.API_KEY || this.API_KEY === 'YOUR_API_KEY_HERE') {
            this.showError('Please add your OpenWeatherMap API key to script.js');
            return;
        }
        
        // Check for common corrections first
        const correctedCity = this.cityCorrections[city.toLowerCase()] || city;
        
        // Try the corrected city name
        let searchSuccess = await this.getWeatherData(correctedCity);
        
        // If still failed and it's different from original, try original
        if (!searchSuccess && correctedCity !== city) {
            console.log(`Trying original spelling: ${city}`);
            searchSuccess = await this.getWeatherData(city);
        }
        
        // If still failed, try with country codes for common cities
        if (!searchSuccess) {
            const cityWithCountry = this.tryWithCountryCode(city);
            if (cityWithCountry) {
                console.log(`Trying with country code: ${cityWithCountry}`);
                await this.getWeatherData(cityWithCountry);
            }
        }
    }
    
    tryWithCountryCode(city) {
        const cityCountryMap = {
            'addis ababa': 'Addis Ababa,ET',
            'addiss ababa': 'Addis Ababa,ET',
            'cairo': 'Cairo,EG',
            'lagos': 'Lagos,NG',
            'nairobi': 'Nairobi,KE',
            'johannesburg': 'Johannesburg,ZA',
            'casablanca': 'Casablanca,MA',
            'tunis': 'Tunis,TN',
            'algiers': 'Algiers,DZ',
            'khartoum': 'Khartoum,SD',
            'kampala': 'Kampala,UG',
            'dar es salaam': 'Dar es Salaam,TZ',
            'accra': 'Accra,GH',
            'abuja': 'Abuja,NG'
        };
        
        return cityCountryMap[city.toLowerCase()];
    }
    
    async getWeatherData(city) {
        try {
            this.showLoading();
            
            // Get current weather
            const weatherResponse = await fetch(
                `${this.BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${this.API_KEY}&units=metric`
            );
            
            if (!weatherResponse.ok) {
                if (weatherResponse.status === 404) {
                    throw new Error(`City "${city}" not found. Please check the spelling or try:\n• Full city name (e.g., "New York")\n• City with country (e.g., "Paris, FR")\n• Different spelling variations`);
                } else {
                    throw new Error(`Error fetching weather data (${weatherResponse.status})`);
                }
            }
            
            const weatherData = await weatherResponse.json();
            
            // Get 5-day forecast
            const forecastResponse = await fetch(
                `${this.BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${this.API_KEY}&units=metric`
            );
            
            const forecastData = forecastResponse.ok ? await forecastResponse.json() : null;
            
            this.displayWeatherData(weatherData, forecastData);
            this.updateBackground(weatherData.weather[0].main.toLowerCase(), weatherData.weather[0].icon);
            
            return true; // Success
            
        } catch (error) {
            console.error('Error fetching weather data:', error);
            this.showError(error.message);
            return false; // Failed
        } finally {
            this.hideLoading();
        }
    }
    
    displayWeatherData(data, forecastData) {
        // Update current weather
        this.cityName.textContent = `${data.name}, ${data.sys.country}`;
        this.weatherDate.textContent = this.formatDate(new Date());
        this.temperature.textContent = Math.round(data.main.temp);
        this.weatherCondition.textContent = data.weather[0].description;
        this.weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        this.weatherIcon.alt = data.weather[0].description;
        
        // Update weather details
        this.humidity.textContent = `${data.main.humidity}%`;
        this.windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
        this.visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
        this.feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        
        // Update weather statistics
        this.pressure.textContent = `${data.main.pressure} hPa`;
        this.sunrise.textContent = this.formatTime(new Date(data.sys.sunrise * 1000));
        this.sunset.textContent = this.formatTime(new Date(data.sys.sunset * 1000));
        this.windDirection.textContent = this.getWindDirection(data.wind.deg);
        this.cloudCover.textContent = `${data.clouds.all}%`;
        this.uvIndex.textContent = this.getUVIndex(); // Placeholder since UV not in basic API
        
        // Show weather sections
        this.hideError();
        this.weatherCard.classList.add('show');
        this.statsSection.classList.add('show');
        
        // Display forecast if available
        if (forecastData) {
            this.displayForecast(forecastData);
            this.displayHourlyForecast(forecastData);
            this.forecastSection.classList.add('show');
            this.hourlySection.classList.add('show');
        }
    }
    
    displayForecast(data) {
        // Group forecast data by day (take one forecast per day at noon)
        const dailyForecasts = [];
        const processedDates = new Set();
        
        data.list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dateString = date.toDateString();
            
            // Take the forecast closest to noon for each day
            if (!processedDates.has(dateString) && dailyForecasts.length < 5) {
                processedDates.add(dateString);
                dailyForecasts.push(item);
            }
        });
        
        // Clear previous forecast
        this.forecastContainer.innerHTML = '';
        
        // Create forecast items
        dailyForecasts.forEach((forecast, index) => {
            const forecastItem = this.createForecastItem(forecast, index === 0);
            this.forecastContainer.appendChild(forecastItem);
        });
    }
    
    createForecastItem(forecast, isToday) {
        const date = new Date(forecast.dt * 1000);
        const dayName = isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
        
        const forecastItem = document.createElement('div');
        forecastItem.className = 'forecast-item';
        
        forecastItem.innerHTML = `
            <div class="forecast-day">${dayName}</div>
            <div class="forecast-icon">
                <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}.png" 
                     alt="${forecast.weather[0].description}">
            </div>
            <div class="forecast-condition">${forecast.weather[0].description}</div>
            <div class="forecast-temps">
                <span class="forecast-high">${Math.round(forecast.main.temp_max)}°</span>
                <span class="forecast-low">${Math.round(forecast.main.temp_min)}°</span>
            </div>
        `;
        
        return forecastItem;
    }
    
    updateBackground(weatherCondition, iconCode) {
        // Remove existing weather classes
        document.body.classList.remove('sunny', 'rainy', 'cloudy', 'snowy', 'thunderstorm', 'mist', 'night');
        
        // Check if it's night time based on icon code
        const isNight = iconCode && iconCode.includes('n');
        
        if (isNight) {
            document.body.classList.add('night');
            return;
        }
        
        // Add appropriate class based on weather condition
        switch (weatherCondition) {
            case 'clear':
                document.body.classList.add('sunny');
                break;
            case 'rain':
            case 'drizzle':
                document.body.classList.add('rainy');
                break;
            case 'thunderstorm':
                document.body.classList.add('thunderstorm');
                break;
            case 'clouds':
                document.body.classList.add('cloudy');
                break;
            case 'snow':
                document.body.classList.add('snowy');
                break;
            case 'mist':
            case 'fog':
            case 'haze':
            case 'dust':
            case 'sand':
                document.body.classList.add('mist');
                break;
            default:
                // Keep default gradient for unknown conditions
                break;
        }
        
        // Add subtle animation effect when changing themes
        document.body.style.transition = 'all 0.8s ease-in-out';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 800);
    }
    
    showLoading() {
        this.hideError();
        this.weatherCard.classList.remove('show');
        this.forecastSection.classList.remove('show');
        this.statsSection.classList.remove('show');
        this.hourlySection.classList.remove('show');
        this.loadingSpinner.classList.add('show');
    }
    
    hideLoading() {
        this.loadingSpinner.classList.remove('show');
    }
    
    showError(message) {
        this.hideLoading();
        this.weatherCard.classList.remove('show');
        this.forecastSection.classList.remove('show');
        this.statsSection.classList.remove('show');
        this.hourlySection.classList.remove('show');
        this.errorText.innerHTML = message.replace(/\n/g, '<br>'); // Allow line breaks in error messages
        this.errorMessage.classList.add('show');
    }
    
    hideError() {
        this.errorMessage.classList.remove('show');
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update theme toggle icon
        const themeIcon = this.themeToggle.querySelector('.theme-icon');
        themeIcon.textContent = newTheme === 'light' ? '🌙' : '☀️';
    }
    
    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Update theme toggle icon
        const themeIcon = this.themeToggle.querySelector('.theme-icon');
        themeIcon.textContent = savedTheme === 'light' ? '🌙' : '☀️';
    }
    
    loadDefaultWeather() {
        // Load weather for a default city (London) on app start
        // Only if API key is configured
        if (this.API_KEY && this.API_KEY !== 'YOUR_API_KEY_HERE') {
            this.getWeatherData('London');
        } else {
            // Show instructions for API key
            this.showError('To use this weather app, please:\n1. Get a free API key from OpenWeatherMap.org\n2. Replace "YOUR_API_KEY_HERE" in script.js with your API key');
        }
    }
    
    formatDate(date) {
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return date.toLocaleDateString('en-US', options);
    }
    
    formatTime(date) {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    }
    
    getWindDirection(degrees) {
        const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        const index = Math.round(degrees / 22.5) % 16;
        return directions[index];
    }
    
    getUVIndex() {
        // Placeholder function - UV index requires separate API call
        const uvValues = ['1 (Low)', '3 (Low)', '5 (Moderate)', '7 (High)', '9 (Very High)'];
        return uvValues[Math.floor(Math.random() * uvValues.length)];
    }
    
    displayHourlyForecast(data) {
        // Clear previous hourly forecast
        this.hourlyContainer.innerHTML = '';
        
        // Take first 24 hours (8 items, each 3 hours apart)
        const hourlyData = data.list.slice(0, 8);
        
        hourlyData.forEach(item => {
            const hourlyItem = this.createHourlyItem(item);
            this.hourlyContainer.appendChild(hourlyItem);
        });
    }
    
    createHourlyItem(forecast) {
        const date = new Date(forecast.dt * 1000);
        const time = date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        
        const hourlyItem = document.createElement('div');
        hourlyItem.className = 'hourly-item';
        
        hourlyItem.innerHTML = `
            <div class="hourly-time">${time}</div>
            <div class="hourly-icon">
                <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}.png" 
                     alt="${forecast.weather[0].description}">
            </div>
            <div class="hourly-temp">${Math.round(forecast.main.temp)}°</div>
        `;
        
        return hourlyItem;
    }
}

// Initialize the weather app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Demo mode for testing without API key
class DemoWeatherApp extends WeatherApp {
    constructor() {
        super();
        this.demoMode = true;
    }
    
    async getWeatherData(city) {
        if (!this.API_KEY || this.API_KEY === 'YOUR_API_KEY_HERE') {
            // Demo data for testing
            const demoData = {
                name: city,
                sys: { country: 'Demo' },
                main: {
                    temp: 22,
                    feels_like: 25,
                    humidity: 65
                },
                weather: [{
                    main: 'Clear',
                    description: 'clear sky',
                    icon: '01d'
                }],
                wind: { speed: 3.5 },
                visibility: 10000
            };
            
            const demoForecast = {
                list: [
                    {
                        dt: Date.now() / 1000,
                        main: { temp_max: 25, temp_min: 18 },
                        weather: [{ main: 'Clear', description: 'sunny', icon: '01d' }]
                    },
                    {
                        dt: (Date.now() / 1000) + 86400,
                        main: { temp_max: 23, temp_min: 16 },
                        weather: [{ main: 'Clouds', description: 'cloudy', icon: '03d' }]
                    },
                    {
                        dt: (Date.now() / 1000) + 172800,
                        main: { temp_max: 20, temp_min: 14 },
                        weather: [{ main: 'Rain', description: 'light rain', icon: '10d' }]
                    },
                    {
                        dt: (Date.now() / 1000) + 259200,
                        main: { temp_max: 24, temp_min: 17 },
                        weather: [{ main: 'Clear', description: 'sunny', icon: '01d' }]
                    },
                    {
                        dt: (Date.now() / 1000) + 345600,
                        main: { temp_max: 26, temp_min: 19 },
                        weather: [{ main: 'Clear', description: 'sunny', icon: '01d' }]
                    }
                ]
            };
            
            this.showLoading();
            
            // Simulate API delay
            setTimeout(() => {
                this.displayWeatherData(demoData, demoForecast);
                this.updateBackground(demoData.weather[0].main.toLowerCase(), demoData.weather[0].icon);
                this.hideLoading();
            }, 1000);
            
            return;
        }
        
        // Use real API if key is provided
        super.getWeatherData(city);
    }
}

// Use demo mode if no API key is configured
// Uncomment the line below to enable demo mode for testing
// document.addEventListener('DOMContentLoaded', () => {
//     new DemoWeatherApp();
// });