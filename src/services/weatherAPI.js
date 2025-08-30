// const API_KEY = '81918f419785c1a1082b4373f5b8bdcb';
const API_KEY = import.meta.env.VITE_API_KEY;
console.log('API Key:', API_KEY);

const isForecastQuery = (message) => {
  return /\bforecast\b|\bnext\b|\bupcoming\b|\bdays\b|\bweek\b/i.test(message);
};
// console.log('API Key:', process.env.REACT_APP_API_KEY);

const isRainQuery = (message) => {
  return /\brain\b|\braining\b/i.test(message);
};

const isWeatherRelated = (message) => {
  return /(weather|temperature|rain|forecast|snow|humidity|wind|hot|cold)/i.test(message);
};

const extractCity = (message) => {
  const match = message.match(/\b(?:in|of)\s+([a-zA-Z\s]+)/i);
  if (match && match[1]) {
    return match[1].trim();
  }
  return 'Mumbai';
};

const fetchCurrentWeather = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  );

  if (!response.ok) throw new Error('Failed to fetch weather data');

  const data = await response.json();
  return `Current weather in ${data.name}: ${data.weather[0].description}, temperature ${data.main.temp}°C, humidity ${data.main.humidity}%.`;
};

const fetchForecast = async (city, isTomorrow, rainCheck) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
  );

  if (!response.ok) throw new Error('Failed to fetch forecast data');

  const data = await response.json();
  console.log('Forecast Data:', data);

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  if (rainCheck) {
    const tomorrowWeather = data.list.filter(item => item.dt_txt.startsWith(tomorrowStr));
    const rainFound = tomorrowWeather.some(item =>
      item.weather.some(w => w.main.toLowerCase() === 'rain' || w.description.toLowerCase().includes('rain'))
    );

    return rainFound
      ? `Yes, it looks like it will rain tomorrow in ${city}. 🌧️`
      : `No, it doesn't seem like it will rain tomorrow in ${city}. ☀️`;
  }

  let forecastText = `5-Day Forecast for ${city}:\n\n`;
  const dailyData = {};
  data.list.forEach(item => {
    const date = item.dt_txt.split(' ')[0];
    if (!dailyData[date]) {
      dailyData[date] = [];
    }
    dailyData[date].push(item);
  });

  Object.keys(dailyData).slice(0, 5).forEach(date => {
    const temps = dailyData[date].map(i => i.main.temp);
    const avgTemp = (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1);
    const description = dailyData[date][0].weather[0].description;
    forecastText += `${date}: ${description}, Avg Temp: ${avgTemp}°C\n`;
  });

  return forecastText;
};

const getWeather = async (userMessage) => {
  if (!isWeatherRelated(userMessage)) {
    return "Please ask a weather-related question.";
  }
  const city = extractCity(userMessage);
  const wantsForecast = isForecastQuery(userMessage);
  const rainCheck = isRainQuery(userMessage);
  const isTomorrow = /\btomorrow\b/i.test(userMessage);
  console.log("City:", city, "Forecast?", wantsForecast, "Rain?", rainCheck, "Tomorrow?", isTomorrow);

  if (rainCheck && isTomorrow) {
    return await fetchForecast(city, true, true);
  } else if (rainCheck && wantsForecast) {
    return await fetchForecast(city, false, true);
  } else if (wantsForecast) {
    return await fetchForecast(city, false, false);
  } else {
    return await fetchCurrentWeather(city);
  }
};

export const streamWeatherResponse = async (userMessage, setMessages) => {
  const agentMsg = {
    id: (Date.now() + 1).toString(),
    role: 'agent',
    content: '',
    timestamp: new Date()
  };
  setMessages(prev => [...prev, agentMsg]);

  try {
    const realResponse = await getWeather(userMessage);
    let currentText = '';
    for (let i = 0; i < realResponse.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 20)); // simulate typing effect
      currentText += realResponse[i];
      setMessages(prev =>
        prev.map(msg => msg.id === agentMsg.id ? { ...msg, content: currentText } : msg)
      );
    }
  } catch (err) {
    console.error('Error:', err);
    setMessages(prev =>
      prev.map(msg => msg.id === agentMsg.id ? { ...msg, content: 'Sorry, I could not fetch the weather.' } : msg)
    );
  }
};