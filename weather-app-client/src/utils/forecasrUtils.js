import React from "react";

const forecastByDay = (forecastData) => {
  const grouped = {};

  forecastData.list.forEach((item) => {
    const localDate = new Date((item.dt + forecastData.timezone) * 1000)
      .toISOString()
      .split("T")[0];

      if (!grouped[localDate]) {
        grouped[localDate] = []
      }
      grouped[localDate].push(item)
      
  });
  return Object.entries(grouped).map(([date, items])=>{
    const temperatures = items.map((item)=> item.main.temp);
     return {
        date,
        items,
        minTemp:Math.min(...temperatures),
        maxTemp:Math.max(...temperatures)
     }
  })
};

export default forecastByDay;
