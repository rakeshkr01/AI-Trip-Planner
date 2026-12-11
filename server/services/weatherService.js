const https = require("https");
const dns = require("dns");

const GEOCODING_URL =
  "https://geocoding-api.open-meteo.com/v1/search";

const FORECAST_URL =
  "https://api.open-meteo.com/v1/forecast";

const requestJson = (url, retries = 3, timeout = 30000) => {
  return new Promise((resolve, reject) => {
    let attempt = 0;

    const makeRequest = () => {
      attempt++;

      const target = new URL(url);

      const request = https.get(
        {
          hostname: target.hostname,
          path: `${target.pathname}${target.search}`,
          method: "GET",
          family: 4,
          lookup: (hostname, options, callback) => {
            dns.lookup(
              hostname,
              {
                family: 4
              },
              callback
            );
          },
          headers: {
            Accept: "application/json",
            "User-Agent": "AI-Trip-Planner/1.0"
          },
          timeout
        },
        (response) => {
          let body = "";

          response.setEncoding("utf8");

          response.on("data", (chunk) => {
            body += chunk;
          });

          response.on("end", () => {
            const statusCode =
              response.statusCode || 0;

            if (
              statusCode >= 200 &&
              statusCode < 300
            ) {
              try {
                const data = JSON.parse(body);
                resolve(data);
              } catch (error) {
                reject(
                  new Error(
                    "Invalid response received from weather service."
                  )
                );
              }

              return;
            }

            if (
              statusCode >= 500 &&
              attempt < retries
            ) {
              setTimeout(
                makeRequest,
                1000 * attempt
              );
              return;
            }

            reject(
              new Error(
                `Weather service returned HTTP ${statusCode}.`
              )
            );
          });
        }
      );

      request.on("timeout", () => {
        request.destroy(
          new Error(
            "Weather service request timed out."
          )
        );
      });

      request.on("error", (error) => {
        if (attempt < retries) {
          setTimeout(
            makeRequest,
            1000 * attempt
          );
          return;
        }

        reject(error);
      });
    };

    makeRequest();
  });
};

const weatherCodeMap = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail"
};

const outdoorWeatherCodes = new Set([
  0,
  1,
  2,
  3
]);

const getLocationCoordinates = async (
  destination
) => {
  const cleanDestination = String(
    destination || ""
  ).trim();

  if (!cleanDestination) {
    throw new Error(
      "Destination is required."
    );
  }

  const createGeocodingUrl = (
    useCountryCode
  ) => {
    const url = new URL(
      GEOCODING_URL
    );

    url.searchParams.set(
      "name",
      cleanDestination
    );

    url.searchParams.set(
      "count",
      "10"
    );

    url.searchParams.set(
      "language",
      "en"
    );

    url.searchParams.set(
      "format",
      "json"
    );

    if (useCountryCode) {
      url.searchParams.set(
        "countryCode",
        "IN"
      );
    }

    return url;
  };

  let data = await requestJson(
    createGeocodingUrl(true).toString()
  );

  let results = Array.isArray(
    data.results
  )
    ? data.results
    : [];

  if (results.length === 0) {
    data = await requestJson(
      createGeocodingUrl(false).toString()
    );

    results = Array.isArray(
      data.results
    )
      ? data.results
      : [];
  }

  if (results.length === 0) {
    throw new Error(
      `Destination not found: ${cleanDestination}`
    );
  }

  const indianResult =
    results.find(
      (result) =>
        String(
          result.country_code || ""
        ).toUpperCase() === "IN"
    );

  const result =
    indianResult || results[0];

  if (
    !Number.isFinite(
      Number(result.latitude)
    ) ||
    !Number.isFinite(
      Number(result.longitude)
    )
  ) {
    throw new Error(
      `Coordinates unavailable for: ${cleanDestination}`
    );
  }

  return {
    name:
      result.name ||
      cleanDestination,
    latitude: Number(
      result.latitude
    ),
    longitude: Number(
      result.longitude
    ),
    timezone:
      result.timezone ||
      "Asia/Kolkata",
    state:
      result.admin1 || "",
    country:
      result.country || "India"
  };
};

const getWeatherForecast = async ({
  destination,
  forecastDays = 16
}) => {
  const location =
    await getLocationCoordinates(
      destination
    );

  const days = Math.min(
    Math.max(
      Number(forecastDays) || 7,
      1
    ),
    16
  );

  const url = new URL(
    FORECAST_URL
  );

  url.searchParams.set(
    "latitude",
    String(location.latitude)
  );

  url.searchParams.set(
    "longitude",
    String(location.longitude)
  );

  url.searchParams.set(
    "hourly",
    [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "precipitation_probability",
      "precipitation",
      "rain",
      "showers",
      "weather_code",
      "cloud_cover",
      "wind_speed_10m"
    ].join(",")
  );

  url.searchParams.set(
    "forecast_days",
    String(days)
  );

  url.searchParams.set(
    "timezone",
    "auto"
  );

  const data = await requestJson(
    url.toString()
  );

  if (
    !data.hourly ||
    !Array.isArray(
      data.hourly.time
    )
  ) {
    throw new Error(
      "Weather data is unavailable."
    );
  }

  return {
    location,
    timezone:
      data.timezone ||
      location.timezone,
    utcOffsetSeconds:
      data.utc_offset_seconds,
    hourly: data.hourly,
    units: data.hourly_units
  };
};

const getHourWeather = (
  forecast,
  targetDate,
  targetHour
) => {
  const hourText =
    String(targetHour).padStart(
      2,
      "0"
    );

  const target =
    `${targetDate}T${hourText}:00`;

  const index =
    forecast.hourly.time.findIndex(
      (time) => time === target
    );

  if (index === -1) {
    return null;
  }

  const weatherCode =
    Number(
      forecast.hourly.weather_code[
        index
      ]
    );

  const precipitationProbability =
    Number(
      forecast.hourly
        .precipitation_probability[
        index
      ] || 0
    );

  const precipitation =
    Number(
      forecast.hourly.precipitation[
        index
      ] || 0
    );

  const rain =
    Number(
      forecast.hourly.rain[
        index
      ] || 0
    );

  const showers =
    Number(
      forecast.hourly.showers[
        index
      ] || 0
    );

  const temperature =
    Number(
      forecast.hourly.temperature_2m[
        index
      ]
    );

  const apparentTemperature =
    Number(
      forecast.hourly
        .apparent_temperature[
        index
      ]
    );

  const humidity =
    Number(
      forecast.hourly
        .relative_humidity_2m[
        index
      ] || 0
    );

  const cloudCover =
    Number(
      forecast.hourly.cloud_cover[
        index
      ] || 0
    );

  const windSpeed =
    Number(
      forecast.hourly.wind_speed_10m[
        index
      ] || 0
    );

  const description =
    weatherCodeMap[weatherCode] ||
    "Unknown weather";

  let suitability = "Suitable";
  let risk = "Low";

  let recommendation =
    "Weather conditions look suitable for the planned activity.";

  if (
    weatherCode >= 95 ||
    precipitationProbability >= 80 ||
    rain >= 5 ||
    showers >= 5
  ) {
    suitability = "Not suitable";
    risk = "High";

    recommendation =
      "Consider delaying the outdoor activity or choosing an alternative.";
  } else if (
    precipitationProbability >= 50 ||
    rain > 1 ||
    showers > 1 ||
    weatherCode >= 51
  ) {
    suitability = "Use caution";
    risk = "Medium";

    recommendation =
      "Check conditions before leaving and consider a flexible schedule.";
  }

  if (
    outdoorWeatherCodes.has(
      weatherCode
    ) &&
    precipitationProbability < 30
  ) {
    suitability = "Suitable";
    risk = "Low";

    recommendation =
      "Weather conditions are favorable for outdoor activities.";
  }

  return {
    time: target,
    temperature,
    apparentTemperature,
    humidity,
    precipitationProbability,
    precipitation,
    rain,
    showers,
    weatherCode,
    description,
    cloudCover,
    windSpeed,
    suitability,
    risk,
    recommendation
  };
};

const findBestVisitTime = (
  forecast,
  date,
  startHour = 8,
  endHour = 20
) => {
  const candidates = [];

  for (
    let hour = startHour;
    hour <= endHour;
    hour += 1
  ) {
    const weather =
      getHourWeather(
        forecast,
        date,
        hour
      );

    if (!weather) {
      continue;
    }

    let score = 100;

    score -=
      weather.precipitationProbability *
      0.5;

    score -= Math.min(
      weather.precipitation * 8,
      25
    );

    score -= Math.min(
      weather.rain * 8,
      25
    );

    score -= Math.min(
      weather.showers * 8,
      25
    );

    if (
      weather.weatherCode >= 95
    ) {
      score -= 45;
    }

    if (
      weather.windSpeed > 30
    ) {
      score -= 15;
    }

    if (
      weather.cloudCover > 90
    ) {
      score -= 8;
    }

    if (
      weather.temperature >= 18 &&
      weather.temperature <= 32
    ) {
      score += 8;
    }

    candidates.push({
      ...weather,
      score: Math.max(
        0,
        Math.round(score)
      )
    });
  }

  candidates.sort(
    (a, b) => b.score - a.score
  );

  return (
    candidates[0] || null
  );
};

module.exports = {
  getLocationCoordinates,
  getWeatherForecast,
  getHourWeather,
  findBestVisitTime,
  weatherCodeMap
};