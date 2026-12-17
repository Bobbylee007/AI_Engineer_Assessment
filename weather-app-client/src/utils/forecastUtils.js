export const forecastByDay = (forecasts) => {
  const grouped = {};

  if (!forecasts?.forecast?.length) {
    return [];
  }

  forecasts.forecast.forEach((item) => {
    if (!Number.isFinite(item.dt) || !Number.isFinite(forecasts.timezone)) {
      return;
    }

    const timestamp = (item.dt + forecasts.timezone) * 1000;
    const date = new Date(timestamp);

    const localDate = date.toISOString().split("T")[0];

    if (!grouped[localDate]) {
      grouped[localDate] = [];
    }

    grouped[localDate].push(item);
  });

  return Object.entries(grouped).map(([date, items]) => {
    const temperatures = items.map((item) => item.main.temp);

    // Select forecast closest to midday
    const middayForecast = items.reduce((closest, item) => {
      const itemHour = new Date(
        (item.dt + forecasts.timezone) * 1000,
      ).getUTCHours();

      const closestHour = new Date(
        (closest.dt + forecasts.timezone) * 1000,
      ).getUTCHours();

      return Math.abs(itemHour - 12) < Math.abs(closestHour - 12)
        ? item
        : closest;
    });

    const weather = middayForecast.weather?.[0];

    return {
      date,
      items,
      minTemp: Math.min(...temperatures),
      maxTemp: Math.max(...temperatures),
      icon: weather?.icon,
      description: weather?.description,
    };
  });
};

export const formatForecastDate = (date) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
};

export const formatForecastTime = (timestamp, timezone) => {
  return new Date((timestamp + timezone) * 1000).toISOString().slice(11, 16);
};
