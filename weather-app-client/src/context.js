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

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  // state value
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("london");
  const [forecases, setForecases] = useState({
    location: "",
    cloud: 0,
    windSpeed: 0,
    humidity: 0,
    temperature: 0,
    time: null,
  });

  // Api call
  const fetchForecase = async () => {
    setLoading(true);
    try {
      
      const response = await fetch(`${url}${searchTerm}${API_key}`);
      const data = await response.json();
      console.log(data);
      // API response is object
      const {
        name,
        clouds: { all },
        wind: { speed },
        main: { humidity, temp },
        dt,
      } = data;
      // state update
         setForecases({
           location: name,
           cloud: all,
           windSpeed: speed,
           humidity: humidity,
           temperature: temp,
           time: dt,
         });

      setLoading(false)
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchForecase();
  }, [searchTerm]);

  return (
    <AppContext.Provider
      value={{
        loading,
        forecases,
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
