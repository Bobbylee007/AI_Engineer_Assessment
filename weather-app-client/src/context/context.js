import React, {
  useState,
  useContext,
  useEffect,
  useCallback,
  Children,
} from "react";

// const lat = 42
// const lon = 12;

const API_key = "&appid=ce2104ef9fe85ffa5c25e8f2b703a3f4";
const url = `https://api.openweathermap.org/data/2.5/forecast?q=`;
const url_2 = `https://api.openweathermap.org/data/2.5/weather?`;

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  // state value
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState(null);
  const [error, setError] = useState({});
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecasts, setForecasts] = useState({
   location:"",
   forecast:[],
   timezone:0
  });
  // Get user's current location
  const getLocation = () => {
    setLoading(true);
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (error) => {
        setError(error.message);
      },
    );
    setLoading(false);
  };

  // Api call

  const fetchCurrentWeather = async (lat, lon) => {
      console.log("Fetching weather...");
      console.log("Coordinates:", lat, lon);
    
    try {
      const response = await fetch(
        `${url_2}lat=${lat}&lon=${lon}${API_key}&units=metric`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch current weather");
      }else{
        setCurrentWeather(null)
      }
      const data = await response.json();
      // console.log(data);
     
      setCurrentWeather(data);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };


  const fetchForecast = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${url}${searchTerm}${API_key}`);
      const data = await response.json();
      console.log(data);

      // API response is object
      const { city, list } = data;

      // state update
      setForecasts({
        location: data.city,
        forecast: data.list,
        timezone: data.city.timezone,
      });

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

useEffect(() => {
  getLocation();
}, []);

useEffect(() => {
  if (location) {
    fetchCurrentWeather(location.lat, location.lon);
  }
}, [location]);

  useEffect(() => {
    fetchForecast();
  }, [searchTerm]);

  return (
    <AppContext.Provider
      value={{
        loading,
        error,
        currentWeather,
        forecasts,
        searchTerm,
        setSearchTerm,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };
