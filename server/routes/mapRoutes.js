




const express = require("express");

const router = express.Router();

const USER_AGENT = "AI-Trip-Planner/1.0";

const FETCH_TIMEOUT_MS = 15000;
const OVERPASS_TIMEOUT_MS = 12000;

const NOMINATIM_URL =
  "https://nominatim.openstreetmap.org/search";

const OVERPASS_URLS = [
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://lz4.overpass-api.de/api/interpreter",
];

const ROUTING_PROFILES = {
  driving: {
    label: "driving",
    service:
      "https://routing.openstreetmap.de/routed-car/route/v1/driving/",
  },
  cycling: {
    label: "cycling",
    service:
      "https://routing.openstreetmap.de/routed-bike/route/v1/driving/",
  },
  walking: {
    label: "walking",
    service:
      "https://routing.openstreetmap.de/routed-foot/route/v1/driving/",
  },
};

const fetchWithTimeout = async (
  url,
  options = {},
  timeoutMs = FETCH_TIMEOUT_MS
) => {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
};

const isValidCoordinate = (lat, lon) => {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    lat >= -90 &&
    lat <= 90 &&
    lon >= -180 &&
    lon <= 180
  );
};

const isInsideIndia = (lat, lon) => {
  return (
    lat >= 5 &&
    lat <= 38 &&
    lon >= 67 &&
    lon <= 100
  );
};

const calculateDistanceKm = (
  lat1,
  lon1,
  lat2,
  lon2
) => {
  const toRadians = (degree) =>
    (degree * Math.PI) / 180;

  const earthRadiusKm = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return earthRadiusKm * c;
};

const getElementCoordinates = (element) => {
  const lat = Number(
    element?.lat ?? element?.center?.lat
  );

  const lon = Number(
    element?.lon ?? element?.center?.lon
  );

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon)
  ) {
    return null;
  }

  return {
    lat,
    lon,
  };
};

const OVERPASS_CACHE_TTL_MS = 10 * 60 * 1000;
const OVERPASS_STALE_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const OVERPASS_MAX_CACHE_ENTRIES = 150;

const overpassCache = new Map();
const overpassInFlight = new Map();

const fetchOverpass = async (overpassQuery) => {
  const cacheKey = overpassQuery.trim();
  const cached = overpassCache.get(cacheKey);

  if (cached && cached.expiresAt > Date.now()) {
    console.log("Overpass fresh-cache hit");
    return cached.data;
  }

  
  const staleCached = cached &&
    cached.staleUntil > Date.now()
      ? cached
      : null;

  if (cached && !staleCached) {
    overpassCache.delete(cacheKey);
  }

  if (overpassInFlight.has(cacheKey)) {
    console.log("Joining existing Overpass request");
    return overpassInFlight.get(cacheKey);
  }

  const requestPromise = (async () => {
    let lastError = null;

    for (
      let index = 0;
      index < OVERPASS_URLS.length;
      index++
    ) {
      const overpassUrl = OVERPASS_URLS[index];

      console.log(
        `Trying Overpass server: ${overpassUrl}`
      );

      try {
        const response = await fetchWithTimeout(
          overpassUrl,
          {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type":
                "application/x-www-form-urlencoded;charset=UTF-8",
              "User-Agent": USER_AGENT,
            },
            body: new URLSearchParams({
              data: overpassQuery,
            }).toString(),
          },
          OVERPASS_TIMEOUT_MS
        );

        if (!response.ok) {
          const errorText = await response.text();

          lastError = new Error(
            `Overpass HTTP ${response.status}: ${errorText.slice(0, 180)}`
          );

          console.error(lastError.message);
        } else {
          const data = await response.json();

          if (!Array.isArray(data?.elements)) {
            throw new Error(
              "Invalid response received from Overpass."
            );
          }

          if (
            overpassCache.size >=
            OVERPASS_MAX_CACHE_ENTRIES
          ) {
            const oldestKey =
              overpassCache.keys().next().value;

            if (oldestKey !== undefined) {
              overpassCache.delete(oldestKey);
            }
          }

          overpassCache.set(cacheKey, {
            data,
            expiresAt: Date.now() + OVERPASS_CACHE_TTL_MS,
            staleUntil: Date.now() + OVERPASS_STALE_CACHE_TTL_MS,
          });

          console.log(
            `Overpass server succeeded: ${overpassUrl}`
          );

          return data;
        }
      } catch (error) {
        lastError = error;

        const reason =
          error?.name === "AbortError"
            ? `Request timed out after ${OVERPASS_TIMEOUT_MS} ms`
            : (
                error?.cause?.code ||
                error?.message ||
                String(error)
              );

        console.error(
          `Overpass request failed: ${overpassUrl} — ${reason}`
        );
      }

      if (index < OVERPASS_URLS.length - 1) {
        await new Promise((resolve) =>
          setTimeout(resolve, 1000 * (index + 1))
        );
      }
    }

    if (staleCached) {
      console.warn(
        "Overpass is unavailable; returning previously cached map data."
      );
      return staleCached.data;
    }

    throw (
      lastError ||
      new Error("All Overpass servers are unavailable.")
    );
  })();

  overpassInFlight.set(cacheKey, requestPromise);

  try {
    return await requestPromise;
  } finally {
    overpassInFlight.delete(cacheKey);
  }
};

router.get("/search", async (req, res) => {
  try {
    const query = String(
      req.query.q || ""
    ).trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Please enter a location.",
      });
    }

    if (query.length < 2) {
      return res.status(400).json({
        success: false,
        message:
          "Please enter at least 2 characters.",
      });
    }

    const params = new URLSearchParams({
      q: query,
      format: "jsonv2",
      addressdetails: "1",
      limit: "8",
      countrycodes: "in",
      "accept-language": "en",
    });

    const searchUrl =
      `${NOMINATIM_URL}?${params.toString()}`;

    const response = await fetchWithTimeout(
      searchUrl,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "User-Agent": USER_AGENT,
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();

      console.error(
        "Nominatim HTTP Error:",
        response.status,
        errorText.substring(0, 300)
      );

      return res.status(502).json({
        success: false,
        message:
          "Location search service is currently unavailable.",
      });
    }

    const data = await response.json();

    const results = Array.isArray(data)
      ? data
          .filter(
            (item) =>
              item?.address?.country_code?.toLowerCase() ===
              "in"
          )
          .map((item) => ({
            place_id: item.place_id,
            name: item.display_name,
            display_name: item.display_name,
            lat: Number(item.lat),
            lon: Number(item.lon),
            type: item.type || "",
            category: item.category || "",
            address: item.address || {},
          }))
          .filter(
            (item) =>
              Number.isFinite(item.lat) &&
              Number.isFinite(item.lon)
          )
      : [];

    return res.json(results);
  } catch (error) {
    console.error(
      "Map Search Error:",
      error?.message || error
    );

    if (error?.name === "AbortError") {
      return res.status(504).json({
        success: false,
        message:
          "Location search timed out. Please try again.",
      });
    }

    return res.status(502).json({
      success: false,
      message:
        "Unable to connect to the location search service.",
    });
  }
});

router.get(
  "/nearby-places",
  async (req, res) => {
    try {
      const lat = Number(req.query.lat);
      const lon = Number(req.query.lon);

      let radiusKm = Number(
        req.query.radius || 5
      );

      if (!isValidCoordinate(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Valid latitude and longitude are required.",
        });
      }

      if (!isInsideIndia(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Only locations inside India are supported.",
        });
      }

      if (!Number.isFinite(radiusKm)) {
        radiusKm = 5;
      }

      radiusKm = Math.min(
        Math.max(radiusKm, 1),
        10
      );

      const radiusMeters = Math.round(
        radiusKm * 1000
      );

      const overpassQuery = `
[out:json][timeout:20];
(
  nwr(around:${radiusMeters},${lat},${lon})["tourism"~"^(attraction|museum|viewpoint|zoo|theme_park|aquarium|gallery|heritage)$"];
  nwr(around:${radiusMeters},${lat},${lon})["historic"~"^(monument|memorial|castle|archaeological_site|fort|ruins)$"];
  nwr(around:${radiusMeters},${lat},${lon})["leisure"~"^(nature_reserve|park|water_park)$"];
  nwr(around:${radiusMeters},${lat},${lon})["natural"~"^(waterfall|cave_entrance|spring|peak|beach|hot_spring)$"];
);
out center tags;
`;

      const data = await fetchOverpass(
        overpassQuery
      );

      const elements = Array.isArray(data?.elements)
        ? data.elements
        : [];

      const getTouristInfo = (tags) => {
        if (tags.tourism === "museum")
          return {
            category: "Museum",
            score: 100,
          };

        if (tags.tourism === "attraction")
          return {
            category: "Tourist Attraction",
            score: 98,
          };

        if (tags.tourism === "viewpoint")
          return {
            category: "Viewpoint",
            score: 96,
          };

        if (tags.tourism === "zoo")
          return {
            category: "Zoo",
            score: 94,
          };

        if (tags.tourism === "theme_park")
          return {
            category: "Theme Park",
            score: 94,
          };

        if (tags.tourism === "aquarium")
          return {
            category: "Aquarium",
            score: 94,
          };

        if (tags.tourism === "gallery")
          return {
            category: "Gallery",
            score: 88,
          };

        if (tags.tourism === "heritage")
          return {
            category: "Heritage Place",
            score: 90,
          };

        if (tags.historic === "archaeological_site")
          return {
            category: "Archaeological Site",
            score: 99,
          };

        if (tags.historic === "fort")
          return {
            category: "Fort",
            score: 99,
          };

        if (tags.historic === "castle")
          return {
            category: "Historic Castle",
            score: 98,
          };

        if (tags.historic === "monument")
          return {
            category: "Monument",
            score: 95,
          };

        if (tags.historic === "memorial")
          return {
            category: "Memorial",
            score: 92,
          };

        if (tags.historic === "ruins")
          return {
            category: "Historic Ruins",
            score: 96,
          };

        if (tags.leisure === "nature_reserve")
          return {
            category: "Nature Reserve",
            score: 97,
          };

        if (tags.leisure === "water_park")
          return {
            category: "Water Park",
            score: 86,
          };

        if (tags.leisure === "park")
          return {
            category: "Park",
            score: 75,
          };

        if (tags.natural === "waterfall")
          return {
            category: "Waterfall",
            score: 100,
          };

        if (tags.natural === "cave_entrance")
          return {
            category: "Cave",
            score: 90,
          };

        if (tags.natural === "spring")
          return {
            category: "Natural Spring",
            score: 82,
          };

        if (tags.natural === "hot_spring")
          return {
            category: "Hot Spring",
            score: 90,
          };

        if (tags.natural === "peak")
          return {
            category: "Mountain Peak",
            score: 88,
          };

        if (tags.natural === "beach")
          return {
            category: "Beach",
            score: 90,
          };

        return null;
      };

      const excludedKeywords = [
        "college",
        "school",
        "university",
        "hospital",
        "clinic",
        "office",
        "bank",
        "atm",
        "shop",
        "store",
        "market",
        "mall",
        "restaurant",
        "cafe",
        "hotel",
        "hostel",
        "apartment",
        "residential",
        "warehouse",
        "factory",
        "garage",
        "pharmacy",
        "police",
        "station",
        "bus stand",
        "bus stop",
        "railway station",
        "railway office",
        "government",
        "company",
      ];

      const places = elements
        .map((element) => {
          const tags = element.tags || {};

          const name = String(
            tags.name ||
              tags["name:en"] ||
              ""
          ).trim();

          if (!name) return null;

          const lowerName = name.toLowerCase();

          if (
            excludedKeywords.some((keyword) =>
              lowerName.includes(keyword)
            )
          ) {
            return null;
          }

          const touristInfo = getTouristInfo(tags);

          if (!touristInfo) return null;

          const coordinates =
            getElementCoordinates(element);

          if (!coordinates) return null;

          const distanceKm = calculateDistanceKm(
            lat,
            lon,
            coordinates.lat,
            coordinates.lon
          );

          let qualityBonus = 0;

          if (tags.wikipedia) qualityBonus += 15;
          if (tags.website) qualityBonus += 5;
          if (tags.description) qualityBonus += 5;

          if (
            tags.image ||
            tags.wikimedia_commons
          ) {
            qualityBonus += 5;
          }

          return {
            id: `${element.type}-${element.id}`,
            name,
            category: touristInfo.category,
            lat: coordinates.lat,
            lon: coordinates.lon,
            distanceKm: Number(
              distanceKm.toFixed(2)
            ),
            score: touristInfo.score + qualityBonus,
            address: [
              tags["addr:housenumber"],
              tags["addr:street"],
              tags["addr:city"],
              tags["addr:state"],
            ]
              .filter(Boolean)
              .join(", "),
            description: tags.description || "",
            openingHours: tags.opening_hours || "",
            website: tags.website || null,
            wikipedia: tags.wikipedia || null,
          };
        })
        .filter(Boolean);

      const uniquePlaces = places.filter(
        (place, index, array) =>
          index ===
          array.findIndex(
            (other) =>
              other.name.toLowerCase() ===
                place.name.toLowerCase() &&
              Math.abs(other.lat - place.lat) <
                0.0001 &&
              Math.abs(other.lon - place.lon) <
                0.0001
          )
      );

      uniquePlaces.sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }

        return a.distanceKm - b.distanceKm;
      });

      return res.json(
        uniquePlaces.slice(0, 25)
      );
    } catch (error) {
      console.error(
        "Nearby Tourist Places Error:",
        error?.message || error
      );

      return res.status(502).json({
        success: false,
        message:
          "Nearby tourist places service is currently unavailable.",
      });
    }
  }
);

router.get(
  "/nearby-transport",
  async (req, res) => {
    try {
      const lat = Number(req.query.lat);
      const lon = Number(req.query.lon);

      let radiusKm = Number(
        req.query.radius || 5
      );

      if (!isValidCoordinate(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Valid latitude and longitude are required.",
        });
      }

      if (!isInsideIndia(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Only locations inside India are supported.",
        });
      }

      if (!Number.isFinite(radiusKm)) {
        radiusKm = 5;
      }

      radiusKm = Math.min(
        Math.max(radiusKm, 1),
        10
      );

      const radiusMeters = Math.round(
        radiusKm * 1000
      );

      const overpassQuery = `
[out:json][timeout:20];
(
  nwr(around:${radiusMeters},${lat},${lon})["railway"="station"];
  nwr(around:${radiusMeters},${lat},${lon})["railway"="halt"];
  nwr(around:${radiusMeters},${lat},${lon})["amenity"="bus_station"];
  nwr(around:${radiusMeters},${lat},${lon})["highway"="bus_stop"];
  nwr(around:${radiusMeters},${lat},${lon})["aeroway"="aerodrome"];
);
out center tags;
`;

      const data = await fetchOverpass(
        overpassQuery
      );

      const elements = Array.isArray(data?.elements)
        ? data.elements
        : [];

      const getTransportInfo = (tags) => {
        if (
          tags.railway === "station" ||
          tags.railway === "halt"
        ) {
          return {
            category: "Railway Station",
            shortType: "railway",
            score:
              tags.railway === "station"
                ? 100
                : 90,
          };
        }

        if (tags.amenity === "bus_station") {
          return {
            category: "Bus Station",
            shortType: "bus",
            score: 85,
          };
        }

        if (tags.highway === "bus_stop") {
          return {
            category: "Bus Stop",
            shortType: "bus",
            score: 50,
          };
        }

        if (tags.aeroway === "aerodrome") {
          return {
            category: "Airport",
            shortType: "airport",
            score: 100,
          };
        }

        return null;
      };

      const transport = elements
        .map((element) => {
          const tags = element.tags || {};

          const name = String(
            tags.name ||
              tags["name:en"] ||
              ""
          ).trim();

          if (!name) return null;

          const transportInfo =
            getTransportInfo(tags);

          if (!transportInfo) return null;

          const coordinates =
            getElementCoordinates(element);

          if (!coordinates) return null;

          const distance = calculateDistanceKm(
            lat,
            lon,
            coordinates.lat,
            coordinates.lon
          );

          let qualityBonus = 0;

          if (tags.iata) qualityBonus += 15;
          if (tags.icao) qualityBonus += 10;
          if (tags.uic_ref) qualityBonus += 8;
          if (tags.operator) qualityBonus += 4;
          if (tags.network) qualityBonus += 3;

          return {
            id: `${element.type}-${element.id}`,
            name,
            category: transportInfo.category,
            shortType: transportInfo.shortType,
            lat: coordinates.lat,
            lon: coordinates.lon,
            distanceKm: Number(
              distance.toFixed(2)
            ),
            score: transportInfo.score + qualityBonus,
            address: [
              tags["addr:housenumber"],
              tags["addr:street"],
              tags["addr:city"],
              tags["addr:state"],
            ]
              .filter(Boolean)
              .join(", "),
            operator: tags.operator || "",
            network: tags.network || "",
            ref: tags.ref || "",
            uicRef: tags.uic_ref || "",
            iata: tags.iata || "",
            icao: tags.icao || "",
            wheelchair: tags.wheelchair || "",
          };
        })
        .filter(Boolean);

      const uniqueTransport = transport.filter(
        (item, index, array) =>
          index ===
          array.findIndex(
            (other) =>
              other.name.toLowerCase() ===
                item.name.toLowerCase() &&
              other.category === item.category &&
              Math.abs(other.lat - item.lat) <
                0.0001 &&
              Math.abs(other.lon - item.lon) <
                0.0001
          )
      );

      uniqueTransport.sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }

        return a.distanceKm - b.distanceKm;
      });

      return res.json(
        uniqueTransport.slice(0, 40)
      );
    } catch (error) {
      console.error(
        "Nearby Transport Error:",
        error?.message || error
      );

      return res.status(502).json({
        success: false,
        message:
          "Nearby transport service is currently unavailable.",
      });
    }
  }
);

router.get(
  "/nearby-hotels",
  async (req, res) => {
    try {
      const lat = Number(req.query.lat);
      const lon = Number(req.query.lon);

      let radiusKm = Number(
        req.query.radius || 5
      );

      if (!isValidCoordinate(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Valid latitude and longitude are required.",
        });
      }

      if (!isInsideIndia(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Only locations inside India are supported.",
        });
      }

      if (!Number.isFinite(radiusKm)) {
        radiusKm = 5;
      }

      radiusKm = Math.min(
        Math.max(radiusKm, 1),
        10
      );

      const radiusMeters = Math.round(
        radiusKm * 1000
      );

      const overpassQuery = `
[out:json][timeout:20];
nwr(around:${radiusMeters},${lat},${lon})["tourism"~"^(hotel|hostel|guest_house|motel)$"];
out center tags;
`;

      const data = await fetchOverpass(
        overpassQuery
      );

      const elements = Array.isArray(data?.elements)
        ? data.elements
        : [];

      const hotels = elements
        .map((element) => {
          const tags = element.tags || {};

          const name = String(
            tags.name ||
              tags["name:en"] ||
              ""
          ).trim();

          if (!name) return null;

          const coordinates =
            getElementCoordinates(element);

          if (!coordinates) return null;

          const distance = calculateDistanceKm(
            lat,
            lon,
            coordinates.lat,
            coordinates.lon
          );

          return {
            id: `${element.type}-${element.id}`,
            name,
            category: "Hotel",
            type: tags.tourism || "hotel",
            lat: coordinates.lat,
            lon: coordinates.lon,
            distanceKm: Number(
              distance.toFixed(2)
            ),
            address: [
              tags["addr:housenumber"],
              tags["addr:street"],
              tags["addr:city"],
              tags["addr:state"],
            ]
              .filter(Boolean)
              .join(", "),
            operator: tags.operator || "",
            stars: tags.stars || "",
            rooms: tags.rooms || "",
            phone: tags.phone || "",
            website: tags.website || null,
            openingHours: tags.opening_hours || "",
            checkIn: tags.check_in || "",
            checkOut: tags.check_out || "",
          };
        })
        .filter(Boolean);

      const uniqueHotels = hotels.filter(
        (item, index, array) =>
          index ===
          array.findIndex(
            (other) =>
              other.name.toLowerCase() ===
                item.name.toLowerCase() &&
              Math.abs(other.lat - item.lat) <
                0.0001 &&
              Math.abs(other.lon - item.lon) <
                0.0001
          )
      );

      uniqueHotels.sort(
        (a, b) => a.distanceKm - b.distanceKm
      );

      return res.json(
        uniqueHotels.slice(0, 30)
      );
    } catch (error) {
      console.error(
        "Nearby Hotels Error:",
        error?.message || error
      );

      return res.status(502).json({
        success: false,
        message:
          "Nearby hotel service is currently unavailable.",
      });
    }
  }
);

router.get(
  "/nearby-food",
  async (req, res) => {
    try {
      const lat = Number(req.query.lat);
      const lon = Number(req.query.lon);

      let radiusKm = Number(
        req.query.radius || 5
      );

      if (!isValidCoordinate(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Valid latitude and longitude are required.",
        });
      }

      if (!isInsideIndia(lat, lon)) {
        return res.status(400).json({
          success: false,
          message:
            "Only locations inside India are supported.",
        });
      }

      if (!Number.isFinite(radiusKm)) {
        radiusKm = 5;
      }

      radiusKm = Math.min(
        Math.max(radiusKm, 1),
        10
      );

      const radiusMeters = Math.round(
        radiusKm * 1000
      );

      const overpassQuery = `
[out:json][timeout:20];
(
  nwr(around:${radiusMeters},${lat},${lon})["amenity"~"^(restaurant|cafe|fast_food|food_court|ice_cream)$"];
  nwr(around:${radiusMeters},${lat},${lon})["shop"="bakery"];
);
out center tags;
`;

      const data = await fetchOverpass(
        overpassQuery
      );

      const elements = Array.isArray(data?.elements)
        ? data.elements
        : [];

      const food = elements
        .map((element) => {
          const tags = element.tags || {};

          const name = String(
            tags.name ||
              tags["name:en"] ||
              ""
          ).trim();

          if (!name) return null;

          const coordinates =
            getElementCoordinates(element);

          if (!coordinates) return null;

          const type =
            tags.amenity ||
            (tags.shop === "bakery"
              ? "bakery"
              : "food");

          const distance = calculateDistanceKm(
            lat,
            lon,
            coordinates.lat,
            coordinates.lon
          );

          return {
            id: `${element.type}-${element.id}`,
            name,
            category: "Food & Restaurant",
            type,
            lat: coordinates.lat,
            lon: coordinates.lon,
            distanceKm: Number(
              distance.toFixed(2)
            ),
            address: [
              tags["addr:housenumber"],
              tags["addr:street"],
              tags["addr:city"],
              tags["addr:state"],
            ]
              .filter(Boolean)
              .join(", "),
            cuisine: tags.cuisine || "",
            operator: tags.operator || "",
            phone: tags.phone || "",
            website: tags.website || null,
            openingHours: tags.opening_hours || "",
            takeaway: tags.takeaway || "",
            delivery: tags.delivery || "",
          };
        })
        .filter(Boolean);

      const uniqueFood = food.filter(
        (item, index, array) =>
          index ===
          array.findIndex(
            (other) =>
              other.name.toLowerCase() ===
                item.name.toLowerCase() &&
              Math.abs(other.lat - item.lat) <
                0.0001 &&
              Math.abs(other.lon - item.lon) <
                0.0001
          )
      );

      uniqueFood.sort(
        (a, b) => a.distanceKm - b.distanceKm
      );

      return res.json(
        uniqueFood.slice(0, 40)
      );
    } catch (error) {
      console.error(
        "Nearby Food Error:",
        error?.message || error
      );

      return res.status(502).json({
        success: false,
        message:
          "Nearby food service is currently unavailable.",
      });
    }
  }
);

router.get(
  "/route",
  async (req, res) => {
    try {
      const fromLat = Number(
        req.query.fromLat
      );

      const fromLon = Number(
        req.query.fromLon
      );

      const toLat = Number(
        req.query.toLat
      );

      const toLon = Number(
        req.query.toLon
      );

      if (
        !isValidCoordinate(fromLat, fromLon) ||
        !isValidCoordinate(toLat, toLon)
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Valid start and destination coordinates are required.",
        });
      }

      if (
        !isInsideIndia(fromLat, fromLon) ||
        !isInsideIndia(toLat, toLon)
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Route coordinates must be within the supported India map area.",
        });
      }

      if (
        fromLat === toLat &&
        fromLon === toLon
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Starting location and destination cannot be the same.",
        });
      }

      const requestedMode = String(
        req.query.mode || "driving"
      ).toLowerCase();

      const profile =
        ROUTING_PROFILES[requestedMode];

      if (!profile) {
        return res.status(400).json({
          success: false,
          message:
            "Unsupported route mode. Use driving, cycling or walking.",
        });
      }

      const routeUrl =
        `${profile.service}` +
        `${fromLon},${fromLat};${toLon},${toLat}` +
        `?overview=full&geometries=geojson`;

      const response = await fetchWithTimeout(
        routeUrl,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "User-Agent": USER_AGENT,
          },
        },
        15000
      );

      if (!response.ok) {
        const errorText = await response.text();

        console.error(
          "Routing HTTP Error:",
          response.status,
          errorText.substring(0, 300)
        );

        return res.status(502).json({
          success: false,
          message:
            "Route service is currently unavailable.",
        });
      }

      const data = await response.json();

      if (
        data?.code !== "Ok" ||
        !Array.isArray(data?.routes) ||
        data.routes.length === 0
      ) {
        return res.status(404).json({
          success: false,
          message:
            "No route found between the selected locations.",
        });
      }

      const route = data.routes[0];

      const distanceMeters = Number(
        route.distance
      );

      const durationSeconds = Number(
        route.duration
      );

      if (
        !Number.isFinite(distanceMeters) ||
        !Number.isFinite(durationSeconds)
      ) {
        return res.status(502).json({
          success: false,
          message:
            "Route service returned invalid distance or duration.",
        });
      }

      const distanceKm = Number(
        (distanceMeters / 1000).toFixed(2)
      );

      const durationMinutes = Math.max(
        1,
        Math.round(durationSeconds / 60)
      );

      return res.json({
        success: true,
        mode: profile.label,
        distanceKm,
        durationMinutes,
        geometry: route.geometry,
        start: {
          lat: fromLat,
          lon: fromLon,
        },
        destination: {
          lat: toLat,
          lon: toLon,
        },
      });
    } catch (error) {
      console.error(
        "Route Calculation Error:",
        error?.message || error
      );

      if (error?.name === "AbortError") {
        return res.status(504).json({
          success: false,
          message:
            "Route calculation timed out. Please try again.",
        });
      }

      return res.status(502).json({
        success: false,
        message:
          "Unable to connect to the route service.",
      });
    }
  }
);

module.exports = router;