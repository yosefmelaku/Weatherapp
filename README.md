# Weather App

A modern, responsive weather application built with vanilla HTML, CSS, and JavaScript. Features a beautiful glassmorphism design with dark/light theme toggle and dynamic backgrounds based on weather conditions.

## Features

### 🎨 Modern UI Design
- **Glassmorphism Design**: Beautiful frosted glass effect with backdrop blur
- **Dark/Light Theme Toggle**: Switch between themes with smooth transitions
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Dynamic Backgrounds**: Background changes based on weather conditions (sunny, rainy, cloudy, snowy)
- **Smooth Animations**: Fade-in effects and hover animations throughout the app

### 🌤️ Weather Features
- **Current Weather Display**: Temperature, condition, humidity, wind speed, visibility, and "feels like" temperature
- **5-Day Forecast**: Extended weather forecast with daily high/low temperatures
- **Weather Icons**: Official OpenWeatherMap icons for visual weather representation
- **City Search**: Search for weather in any city worldwide
- **Error Handling**: User-friendly error messages for invalid cities or network issues
- **Loading States**: Elegant loading spinner during data fetching

### 📱 Responsive Design
- **Mobile-First Approach**: Optimized for mobile devices with touch-friendly interface
- **Flexible Grid Layout**: Adapts to different screen sizes automatically
- **Readable Typography**: Uses Inter font family for excellent readability
- **Accessible Design**: Proper contrast ratios and semantic HTML structure

## Setup Instructions

### 1. Get OpenWeatherMap API Key
1. Visit [OpenWeatherMap.org](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API Keys section
4. Copy your API key

### 2. Configure the App
1. Open `script.js`
2. Find the line: `this.API_KEY = 'YOUR_API_KEY_HERE';`
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key
4. Save the file

### 3. Run the App
1. Open `index.html` in your web browser
2. The app will load with London weather by default
3. Use the search bar to look up weather for any city

## Demo Mode

For testing without an API key, you can enable demo mode:

1. Open `script.js`
2. Scroll to the bottom of the file
3. Uncomment these lines:
```javascript
document.addEventListener('DOMContentLoaded', () => {
    new DemoWeatherApp();
});
```
4. Comment out the original initialization:
```javascript
// document.addEventListener('DOMContentLoaded', () => {
//     new WeatherApp();
// });
```

Demo mode shows sample weather data for any city you search.

## File Structure

```
weather-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styles with glassmorphism design
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## Browser Compatibility

- **Modern Browsers**: Chrome 88+, Firefox 87+, Safari 14+, Edge 88+
- **Features Used**: CSS Grid, Flexbox, CSS Variables, Fetch API, ES6 Classes
- **Fallbacks**: Graceful degradation for older browsers

## Customization

### Themes
The app uses CSS custom properties for easy theme customization. Edit the `:root` and `[data-theme="light"]` selectors in `styles.css` to modify colors.

### Weather Backgrounds
Add new weather condition backgrounds by:
1. Adding CSS classes in `styles.css` (e.g., `.foggy`, `.windy`)
2. Updating the `updateBackground()` method in `script.js`

### API Configuration
The app uses OpenWeatherMap's free tier which includes:
- Current weather data
- 5-day forecast
- 1000 API calls per day
- No credit card required

## Performance Features

- **Efficient API Usage**: Combines current weather and forecast in minimal API calls
- **Responsive Images**: Weather icons are optimized for different screen densities
- **CSS Animations**: Hardware-accelerated transforms for smooth performance
- **Lazy Loading**: Forecast data only loads after current weather is displayed

## Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmark elements
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: Alt text for images and descriptive labels
- **Color Contrast**: WCAG AA compliant color combinations
- **Focus Indicators**: Clear focus states for keyboard users

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!

## Credits

- **Weather Data**: [OpenWeatherMap API](https://openweathermap.org/api)
- **Fonts**: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- **Icons**: Weather icons provided by OpenWeatherMap