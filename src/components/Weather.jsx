import React, { useEffect, useRef, useState } from "react";
// import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);
  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };
  const search = async (city) => {
    if (city === "") {
      alert("Enter city name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }
      // console.log(data);

      const icon = allIcons[data.weather[0].icon] || clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      //   console.log(error);
      setWeatherData(false);
      // console.log("error to get data");
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${
              import.meta.env.VITE_APP_ID
            }`;

            const response = await fetch(url);
            const data = await response.json();

            if (!response.ok) {
              alert(data.message);
              return;
            }

            const icon = allIcons[data.weather[0].icon] || clear_icon;
            setWeatherData({
              humidity: data.main.humidity,
              windSpeed: data.wind.speed,
              temperature: Math.floor(data.main.temp),
              location: data.name,
              icon: icon,
            });
          } catch (error) {
            console.log("Error getting location weather:", error);
            search("London");
          }
        },
        (error) => {
          console.log("Geolocation error:", error.message);
          search("London"); // fallback
        }
      );
    } else {
      search("London"); // fallback
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#000000e5] to-[#2c233d34]  flex items-center justify-center">
      <div className="bg-gradient-to-br from-[#053cbd52] to-[#7b669917] bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-10 sm:w-full   max-w-md shadow-3xl border border-white/50">
        {/* Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 w-full">
          <input
            type="text"
            placeholder="Search city..."
            ref={inputRef}
            className="w-full sm:w-[80%] h-12 sm:h-12 sm:px-4 px-6 rounded-full bg-white text-gray-700 placeholder-gray-800  placeholder:text-base text-base sm:text-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-white/50 transition"
          />
          <button
            onClick={() => search(inputRef.current.value)}
            className="w-12 sm:w-12 h-12 sm:h-12 flex items-center justify-center bg-white rounded-full mt-4 sm:mt-0 hover:scale-105  hover:focus:ring-2 focus:ring-white/50 transition-transform">
            <img
              src={search_icon}
              alt="search"
              className="w-4 sm:w-4 h-4 sm:h-4"
            />
          </button>
        </div>
        {/* Weather */}
        {weatherData && (
          <div className="flex flex-col items-center text-center">
            <img
              src={weatherData.icon}
              alt="weather-icon"
              className="w-28 h-28 mb-4 drop-shadow-lg animate-pulse"
            />
            <h1 className="text-white sm:text-2xl  font-bold mb-1">
              {weatherData.temperature}°C
            </h1>
            <h2 className="text-white sm:text-2xl  font-bold tracking-wide">
              {weatherData.location}
            </h2>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-6 mt-10 w-auto">
              {/* Humidity Card */}
              <div className="flex flex-col items-center bg-gradient-to-r from-blue-400 to-blue-600 p-5 rounded-2xl hover:scale-105 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl">
                <img
                  src={humidity_icon}
                  alt="humidity"
                  className="w-7 mb-4 drop-shadow-xl"
                />
                <p className="text-base font-medium text-white">
                  {weatherData.humidity}%
                </p>
                <span className="text-sm text-white mt-1">Humidity</span>
              </div>

       {/* Wind Speed Card */}
              <div className="flex flex-col items-center bg-gradient-to-r from-green-400 to-green-600 rounded-2xl p-5 hover:scale-105 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl">
                <img
                  src={wind_icon}
                  alt="wind"
                  className="w-7 mb-4 drop-shadow-xl"
                />
                <p className="text-base font-medium text-white">
                  {weatherData.windSpeed} km/h
                </p>
                <span className="text-sm text-white mt-1">Wind Speed</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
