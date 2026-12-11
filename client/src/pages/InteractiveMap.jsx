// import React, {
//   useMemo,
//   useState,
// } from "react";

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Polyline,
//   useMap,
// } from "react-leaflet";

// import L from "leaflet";

// import { useNavigate } from "react-router-dom";

// import "leaflet/dist/leaflet.css";
// import "./InteractiveMap.css";

// const INDIA_CENTER = [
//   22.9734,
//   78.6569,
// ];

// const INDIA_BOUNDS = [
//   [6.0, 67.5],
//   [37.5, 99.0],
// ];

// const API_BASE_URL =
//   "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/map";

// const mainLocationIcon = L.divIcon({
//   className:
//     "main-location-marker-wrapper",

//   html: `
//     <div class="main-location-marker">
//       <div class="main-location-dot"></div>
//     </div>
//   `,

//   iconSize: [34, 44],
//   iconAnchor: [17, 42],
//   popupAnchor: [0, -40],
// });

// const touristPlaceIcon = L.divIcon({
//   className:
//     "tourist-marker-wrapper",

//   html: `
//     <div class="tourist-marker">
//       <span></span>
//     </div>
//   `,

//   iconSize: [22, 22],
//   iconAnchor: [11, 11],
//   popupAnchor: [0, -12],
// });

// const railwayIcon = L.divIcon({
//   className:
//     "transport-marker-wrapper",

//   html: `
//     <div class="transport-marker railway-marker">
//       R
//     </div>
//   `,

//   iconSize: [24, 24],
//   iconAnchor: [12, 12],
//   popupAnchor: [0, -13],
// });

// const busIcon = L.divIcon({
//   className:
//     "transport-marker-wrapper",

//   html: `
//     <div class="transport-marker bus-marker">
//       B
//     </div>
//   `,

//   iconSize: [24, 24],
//   iconAnchor: [12, 12],
//   popupAnchor: [0, -13],
// });

// const airportIcon = L.divIcon({
//   className:
//     "transport-marker-wrapper",

//   html: `
//     <div class="transport-marker airport-marker">
//       A
//     </div>
//   `,

//   iconSize: [24, 24],
//   iconAnchor: [12, 12],
//   popupAnchor: [0, -13],
// });

// const hotelIcon = L.divIcon({
//   className:
//     "transport-marker-wrapper",

//   html: `
//     <div class="transport-marker hotel-marker">
//       H
//     </div>
//   `,

//   iconSize: [24, 24],
//   iconAnchor: [12, 12],
//   popupAnchor: [0, -13],
// });

// const foodIcon = L.divIcon({
//   className:
//     "transport-marker-wrapper",

//   html: `
//     <div class="transport-marker food-marker">
//       F
//     </div>
//   `,

//   iconSize: [24, 24],
//   iconAnchor: [12, 12],
//   popupAnchor: [0, -13],
// });

// function LocationMapMover({
//   location,
// }) {
//   const map = useMap();

//   React.useEffect(() => {
//     if (!location) {
//       return;
//     }

//     const lat = Number(location.lat);
//     const lon = Number(location.lon);

//     if (
//       !Number.isFinite(lat) ||
//       !Number.isFinite(lon)
//     ) {
//       return;
//     }

//     const locationType =
//       String(
//         location.type || ""
//       ).toLowerCase();

//     const isAdministrative =
//       locationType === "administrative" ||
//       locationType === "state" ||
//       locationType === "boundary";

//     const zoomLevel =
//       isAdministrative ? 7 : 13;

//     map.flyTo(
//       [lat, lon],
//       zoomLevel,
//       {
//         duration: 1.4,
//         easeLinearity: 0.25,
//       }
//     );
//   }, [location, map]);

//   return null;
// }

// function FeatureMover({
//   feature,
// }) {
//   const map = useMap();

//   React.useEffect(() => {
//     if (!feature) {
//       return;
//     }

//     const lat = Number(feature.lat);
//     const lon = Number(feature.lon);

//     if (
//       !Number.isFinite(lat) ||
//       !Number.isFinite(lon)
//     ) {
//       return;
//     }

//     map.flyTo(
//       [lat, lon],
//       15,
//       {
//         duration: 1.1,
//         easeLinearity: 0.25,
//       }
//     );
//   }, [feature, map]);

//   return null;
// }

// function RouteMapMover({
//   routeData,
// }) {
//   const map = useMap();

//   React.useEffect(() => {
//     const coordinates =
//       routeData?.geometry?.coordinates;

//     if (
//       !Array.isArray(coordinates) ||
//       coordinates.length === 0
//     ) {
//       return;
//     }

//     const routePoints = coordinates
//       .map(([lon, lat]) => [
//         Number(lat),
//         Number(lon),
//       ])
//       .filter(
//         ([lat, lon]) =>
//           Number.isFinite(lat) &&
//           Number.isFinite(lon)
//       );

//     if (routePoints.length < 2) {
//       return;
//     }

//     map.fitBounds(
//       routePoints,
//       {
//         padding: [50, 50],
//         maxZoom: 15,
//         animate: true,
//         duration: 0.9,
//       }
//     );
//   }, [routeData, map]);

//   return null;
// }

// const INDIA_ADMINISTRATIVE_UNITS = [
//   {
//     name: "Andhra Pradesh",
//     type: "State",
//   },
//   {
//     name: "Arunachal Pradesh",
//     type: "State",
//   },
//   {
//     name: "Assam",
//     type: "State",
//   },
//   {
//     name: "Bihar",
//     type: "State",
//   },
//   {
//     name: "Chhattisgarh",
//     type: "State",
//   },
//   {
//     name: "Goa",
//     type: "State",
//   },
//   {
//     name: "Gujarat",
//     type: "State",
//   },
//   {
//     name: "Haryana",
//     type: "State",
//   },
//   {
//     name: "Himachal Pradesh",
//     type: "State",
//   },
//   {
//     name: "Jharkhand",
//     type: "State",
//   },
//   {
//     name: "Karnataka",
//     type: "State",
//   },
//   {
//     name: "Kerala",
//     type: "State",
//   },
//   {
//     name: "Madhya Pradesh",
//     type: "State",
//   },
//   {
//     name: "Maharashtra",
//     type: "State",
//   },
//   {
//     name: "Manipur",
//     type: "State",
//   },
//   {
//     name: "Meghalaya",
//     type: "State",
//   },
//   {
//     name: "Mizoram",
//     type: "State",
//   },
//   {
//     name: "Nagaland",
//     type: "State",
//   },
//   {
//     name: "Odisha",
//     type: "State",
//   },
//   {
//     name: "Punjab",
//     type: "State",
//   },
//   {
//     name: "Rajasthan",
//     type: "State",
//   },
//   {
//     name: "Sikkim",
//     type: "State",
//   },
//   {
//     name: "Tamil Nadu",
//     type: "State",
//   },
//   {
//     name: "Telangana",
//     type: "State",
//   },
//   {
//     name: "Tripura",
//     type: "State",
//   },
//   {
//     name: "Uttar Pradesh",
//     type: "State",
//   },
//   {
//     name: "Uttarakhand",
//     type: "State",
//   },
//   {
//     name: "West Bengal",
//     type: "State",
//   },
//   {
//     name:
//       "Andaman and Nicobar Islands",
//     type: "Union Territory",
//   },
//   {
//     name: "Chandigarh",
//     type: "Union Territory",
//   },
//   {
//     name:
//       "Dadra and Nagar Haveli and Daman and Diu",
//     type: "Union Territory",
//   },
//   {
//     name: "Delhi",
//     type: "Union Territory",
//   },
//   {
//     name: "Jammu and Kashmir",
//     type: "Union Territory",
//   },
//   {
//     name: "Ladakh",
//     type: "Union Territory",
//   },
//   {
//     name: "Lakshadweep",
//     type: "Union Territory",
//   },
//   {
//     name: "Puducherry",
//     type: "Union Territory",
//   },
// ];

// function InteractiveMap() {
//   const navigate = useNavigate();

//   const [
//     searchText,
//     setSearchText,
//   ] = useState("");

//   const [
//     searchResults,
//     setSearchResults,
//   ] = useState([]);

//   const [
//     searchFocused,
//     setSearchFocused,
//   ] = useState(false);

//   const [
//     searchLoading,
//     setSearchLoading,
//   ] = useState(false);

//   const [
//     error,
//     setError,
//   ] = useState("");

//   const [
//     selectedLocation,
//     setSelectedLocation,
//   ] = useState(null);

//   const [
//     touristPlaces,
//     setTouristPlaces,
//   ] = useState([]);

//   const [
//     selectedTouristPlace,
//     setSelectedTouristPlace,
//   ] = useState(null);

//   const [
//     transportPlaces,
//     setTransportPlaces,
//   ] = useState([]);

//   const [
//     selectedTransport,
//     setSelectedTransport,
//   ] = useState(null);

//   const [
//     hotelPlaces,
//     setHotelPlaces,
//   ] = useState([]);

//   const [
//     selectedHotel,
//     setSelectedHotel,
//   ] = useState(null);

//   const [
//     foodPlaces,
//     setFoodPlaces,
//   ] = useState([]);

//   const [
//     selectedFood,
//     setSelectedFood,
//   ] = useState(null);

//   const [
//     activeCategory,
//     setActiveCategory,
//   ] = useState("tourist");

//   const [
//     radius,
//     setRadius,
//   ] = useState(10);

//   const [
//     placesLoading,
//     setPlacesLoading,
//   ] = useState(false);

//   const [
//     transportLoading,
//     setTransportLoading,
//   ] = useState(false);

//   const [
//     hotelsLoading,
//     setHotelsLoading,
//   ] = useState(false);

//   const [
//     foodLoading,
//     setFoodLoading,
//   ] = useState(false);

//   const [
//     routeData,
//     setRouteData,
//   ] = useState(null);

//   const [
//     routeLoading,
//     setRouteLoading,
//   ] = useState(false);

//   const [
//     routeError,
//     setRouteError,
//   ] = useState("");

//   const routeMode = "driving";

//   const administrativeSuggestions =
//     useMemo(() => {
//       const query =
//         searchText
//           .trim()
//           .toLowerCase();

//       if (!query) {
//         return INDIA_ADMINISTRATIVE_UNITS.slice(
//           0,
//           8
//         );
//       }

//       return INDIA_ADMINISTRATIVE_UNITS
//         .filter((item) =>
//           item.name
//             .toLowerCase()
//             .includes(query)
//         )
//         .slice(0, 8);
//     }, [searchText]);

//   const selectedLocationIsAdministrative =
//     useMemo(() => {
//       if (!selectedLocation) {
//         return false;
//       }

//       const type =
//         String(
//           selectedLocation.type || ""
//         ).toLowerCase();

//       return [
//         "administrative",
//         "state",
//         "boundary",
//       ].includes(type);
//     }, [selectedLocation]);

//   const locationDetails =
//     useMemo(() => {
//       if (!selectedLocation) {
//         return {
//           city: "",
//           district: "",
//           state: "",
//           country: "",
//           postcode: "",
//         };
//       }

//       const address =
//         selectedLocation.address ||
//         {};

//       return {
//         city:
//           address.city ||
//           address.town ||
//           address.village ||
//           address.municipality ||
//           address.city_district ||
//           "",

//         district:
//           address.state_district ||
//           address.district ||
//           "",

//         state:
//           address.state ||
//           "",

//         country:
//           address.country ||
//           "India",

//         postcode:
//           address.postcode ||
//           "",
//       };
//     }, [selectedLocation]);

//   const isAdministrativeLocation = (
//     location
//   ) => {
//     if (!location) {
//       return false;
//     }

//     const type =
//       String(
//         location.type || ""
//       ).toLowerCase();

//     return [
//       "administrative",
//       "state",
//       "boundary",
//     ].includes(type);
//   };

//   const getCoordinates = (
//     location
//   ) => {
//     const lat = Number(
//       location?.lat
//     );

//     const lon = Number(
//       location?.lon
//     );

//     if (
//       !Number.isFinite(lat) ||
//       !Number.isFinite(lon)
//     ) {
//       return null;
//     }

//     return {
//       lat,
//       lon,
//     };
//   };

//   const loadNearbyPlaces =
//     async (
//       location,
//       selectedRadius
//     ) => {
//       if (
//         !location ||
//         isAdministrativeLocation(location)
//       ) {
//         setTouristPlaces([]);
//         setSelectedTouristPlace(null);
//         return;
//       }

//       const coordinates =
//         getCoordinates(location);

//       if (!coordinates) {
//         return;
//       }

//       try {
//         setPlacesLoading(true);
//         setError("");

//         const response =
//           await fetch(
//             `${API_BASE_URL}/nearby-places?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.message ||
//               "Tourist places failed."
//           );
//         }

//         setTouristPlaces(
//           Array.isArray(data)
//             ? data
//             : []
//         );
//       } catch (error) {
//         console.error(
//           "Tourist places error:",
//           error
//         );

//         setTouristPlaces([]);

//         setError(
//           "Nearby tourist places could not be loaded."
//         );
//       } finally {
//         setPlacesLoading(false);
//       }
//     };

//   const loadNearbyTransport =
//     async (
//       location,
//       selectedRadius
//     ) => {
//       if (
//         !location ||
//         isAdministrativeLocation(location)
//       ) {
//         setTransportPlaces([]);
//         setSelectedTransport(null);
//         return;
//       }

//       const coordinates =
//         getCoordinates(location);

//       if (!coordinates) {
//         return;
//       }

//       try {
//         setTransportLoading(true);
//         setError("");

//         const response =
//           await fetch(
//             `${API_BASE_URL}/nearby-transport?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.message ||
//               "Transport failed."
//           );
//         }

//         setTransportPlaces(
//           Array.isArray(data)
//             ? data
//             : []
//         );
//       } catch (error) {
//         console.error(
//           "Transport error:",
//           error
//         );

//         setTransportPlaces([]);

//         setError(
//           "Nearby transport could not be loaded."
//         );
//       } finally {
//         setTransportLoading(false);
//       }
//     };

//   const loadNearbyHotels =
//     async (
//       location,
//       selectedRadius
//     ) => {
//       if (
//         !location ||
//         isAdministrativeLocation(location)
//       ) {
//         setHotelPlaces([]);
//         setSelectedHotel(null);
//         return;
//       }

//       const coordinates =
//         getCoordinates(location);

//       if (!coordinates) {
//         return;
//       }

//       try {
//         setHotelsLoading(true);
//         setError("");

//         const response =
//           await fetch(
//             `${API_BASE_URL}/nearby-hotels?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.message ||
//               "Hotels failed."
//           );
//         }

//         setHotelPlaces(
//           Array.isArray(data)
//             ? data
//             : []
//         );
//       } catch (error) {
//         console.error(
//           "Hotels error:",
//           error
//         );

//         setHotelPlaces([]);

//         setError(
//           "Nearby hotels could not be loaded."
//         );
//       } finally {
//         setHotelsLoading(false);
//       }
//     };

//   const loadNearbyFood =
//     async (
//       location,
//       selectedRadius
//     ) => {
//       if (
//         !location ||
//         isAdministrativeLocation(location)
//       ) {
//         setFoodPlaces([]);
//         setSelectedFood(null);
//         return;
//       }

//       const coordinates =
//         getCoordinates(location);

//       if (!coordinates) {
//         return;
//       }

//       try {
//         setFoodLoading(true);
//         setError("");

//         const response =
//           await fetch(
//             `${API_BASE_URL}/nearby-food?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.message ||
//               "Food failed."
//           );
//         }

//         setFoodPlaces(
//           Array.isArray(data)
//             ? data
//             : []
//         );
//       } catch (error) {
//         console.error(
//           "Food error:",
//           error
//         );

//         setFoodPlaces([]);

//         setError(
//           "Nearby food locations could not be loaded."
//         );
//       } finally {
//         setFoodLoading(false);
//       }
//     };

//   const loadActiveCategory =
//     async (
//       category,
//       location = selectedLocation,
//       selectedRadius = radius
//     ) => {
//       if (!location) {
//         return;
//       }

//       if (
//         isAdministrativeLocation(location)
//       ) {
//         return;
//       }

//       if (category === "tourist") {
//         await loadNearbyPlaces(
//           location,
//           selectedRadius
//         );
//         return;
//       }

//       if (
//         category === "railway" ||
//         category === "bus" ||
//         category === "airport"
//       ) {
//         await loadNearbyTransport(
//           location,
//           selectedRadius
//         );
//         return;
//       }

//       if (category === "hotel") {
//         await loadNearbyHotels(
//           location,
//           selectedRadius
//         );
//         return;
//       }

//       if (category === "food") {
//         await loadNearbyFood(
//           location,
//           selectedRadius
//         );
//       }
//     };

//   const loadRoute =
//     async (destination) => {
//       if (
//         !selectedLocation ||
//         !destination
//       ) {
//         return;
//       }

//       const fromLat =
//         Number(
//           selectedLocation.lat
//         );

//       const fromLon =
//         Number(
//           selectedLocation.lon
//         );

//       const toLat =
//         Number(
//           destination.lat
//         );

//       const toLon =
//         Number(
//           destination.lon
//         );

//       if (
//         !Number.isFinite(fromLat) ||
//         !Number.isFinite(fromLon) ||
//         !Number.isFinite(toLat) ||
//         !Number.isFinite(toLon)
//       ) {
//         setRouteData(null);
//         setRouteError(
//           "Valid coordinates are required to calculate the route."
//         );
//         return;
//       }

//       if (
//         fromLat === toLat &&
//         fromLon === toLon
//       ) {
//         setRouteData(null);
//         setRouteError(
//           "Starting location and destination cannot be the same."
//         );
//         return;
//       }

//       try {
//         setRouteLoading(true);
//         setRouteError("");
//         setRouteData(null);

//         const params =
//           new URLSearchParams({
//             fromLat: String(
//               fromLat
//             ),
//             fromLon: String(
//               fromLon
//             ),
//             toLat: String(
//               toLat
//             ),
//             toLon: String(
//               toLon
//             ),
//             mode: routeMode,
//           });

//         const response =
//           await fetch(
//             `${API_BASE_URL}/route?${params.toString()}`
//           );

//         const data =
//           await response.json();

//         if (
//           !response.ok ||
//           !data?.success
//         ) {
//           throw new Error(
//             data?.message ||
//               "Route calculation failed."
//           );
//         }

//         setRouteData(data);
//       } catch (error) {
//         console.error(
//           "Route error:",
//           error
//         );

//         setRouteData(null);

//         setRouteError(
//           error.message ||
//             "Unable to calculate route."
//         );
//       } finally {
//         setRouteLoading(false);
//       }
//     };

//   const renderRouteSection =
//     (destination) => (
//       <div
//         className="route-section"
//         style={{
//           marginTop: "18px",
//         }}
//       >
//         <button
//           type="button"
//           className="back-to-location-button"
//           onClick={() =>
//             loadRoute(destination)
//           }
//           disabled={routeLoading}
//         >
//           {routeLoading
//             ? "Calculating Route..."
//             : routeData
//             ? "Recalculate Route"
//             : "Get Route"}
//         </button>

//         {routeError && (
//           <div
//             className="map-error"
//             style={{
//               marginTop: "10px",
//             }}
//           >
//             {routeError}
//           </div>
//         )}

//         {routeData && (
//           <div
//             className="route-summary"
//             style={{
//               display: "grid",
//               gridTemplateColumns:
//                 "1fr 1fr",
//               gap: "10px",
//               marginTop: "12px",
//             }}
//           >
//             <div className="place-detail-box">
//               <span>MODE</span>
//               <strong>
//                 {routeData.mode ||
//                   routeMode}
//               </strong>
//             </div>

//             <div className="place-detail-box">
//               <span>DISTANCE</span>
//               <strong>
//                 {routeData.distanceKm} km
//               </strong>
//             </div>

//             <div
//               className="place-detail-box full-width"
//               style={{
//                 gridColumn:
//                   "1 / -1",
//               }}
//             >
//               <span>
//                 ESTIMATED TIME
//               </span>

//               <strong>
//                 {
//                   routeData.durationMinutes
//                 }{" "}
//                 minutes
//               </strong>
//             </div>
//           </div>
//         )}
//       </div>
//     );

//   const resetSelectedDetails =
//     () => {
//       setSelectedTouristPlace(
//         null
//       );

//       setSelectedTransport(
//         null
//       );

//       setSelectedHotel(null);
//       setSelectedFood(null);

//       setRouteData(null);
//       setRouteError("");
//     };

//   const resetNearbyData =
//     () => {
//       setTouristPlaces([]);
//       setTransportPlaces([]);
//       setHotelPlaces([]);
//       setFoodPlaces([]);

//       setSelectedTouristPlace(
//         null
//       );

//       setSelectedTransport(
//         null
//       );

//       setSelectedHotel(null);
//       setSelectedFood(null);
//     };

//   const searchLocation =
//     async (query) => {
//       try {
//         setSearchLoading(true);
//         setError("");
//         setSearchResults([]);
//         setSearchFocused(false);

//         resetNearbyData();

//         setRouteData(null);
//         setRouteError("");

//         const response =
//           await fetch(
//             `${API_BASE_URL}/search?q=${encodeURIComponent(
//               query
//             )}`
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.message ||
//               "Search failed."
//           );
//         }

//         if (
//           !Array.isArray(data) ||
//           data.length === 0
//         ) {
//           setSelectedLocation(
//             null
//           );

//           setError(
//             "No Indian location found."
//           );

//           return;
//         }

//         const uniqueResults =
//           data.filter(
//             (
//               item,
//               index,
//               array
//             ) =>
//               index ===
//               array.findIndex(
//                 (other) =>
//                   other.display_name ===
//                     item.display_name &&
//                   other.lat ===
//                     item.lat &&
//                   other.lon ===
//                     item.lon
//               )
//           );

//         const firstResult =
//           uniqueResults[0];

//         setSelectedLocation(
//           firstResult
//         );

//         setSearchResults([]);
//         setSearchFocused(false);

//         setActiveCategory(
//           "tourist"
//         );

//         await loadNearbyPlaces(
//           firstResult,
//           radius
//         );
//       } catch (error) {
//         console.error(
//           "Location search error:",
//           error
//         );

//         setSelectedLocation(
//           null
//         );

//         setSearchResults([]);
//         resetNearbyData();

//         setError(
//           "Location search failed. Please check the backend server."
//         );
//       } finally {
//         setSearchLoading(false);
//       }
//     };

//   const handleSearch =
//     async (event) => {
//       event.preventDefault();

//       const query =
//         searchText.trim();

//       if (!query) {
//         setError(
//           "Please enter a location."
//         );
//         return;
//       }

//       await searchLocation(
//         query
//       );
//     };

//   const handleAdminSuggestion =
//     async (item) => {
//       setSearchText(
//         item.name
//       );

//       setSearchFocused(false);
//       setSearchResults([]);
//       setError("");

//       await searchLocation(
//         `${item.name}, India`
//       );
//     };

//   const handleResultClick =
//     async (location) => {
//       setSelectedLocation(
//         location
//       );

//       setSearchResults([]);
//       setSearchFocused(false);
//       setError("");

//       resetNearbyData();

//       setRouteData(null);
//       setRouteError("");

//       setActiveCategory(
//         "tourist"
//       );

//       setSearchText(
//         location.name ||
//           location.display_name
//             ?.split(",")[0] ||
//           ""
//       );

//       await loadNearbyPlaces(
//         location,
//         radius
//       );
//     };

//   const handleRadiusChange =
//     async (newRadius) => {
//       setRadius(newRadius);

//       setRouteData(null);
//       setRouteError("");
//       setError("");

//       if (!selectedLocation) {
//         return;
//       }

//       await loadActiveCategory(
//         activeCategory,
//         selectedLocation,
//         newRadius
//       );
//     };

//   const handleCategoryChange =
//     async (category) => {
//       setActiveCategory(
//         category
//       );

//       resetSelectedDetails();

//       setError("");

//       if (!selectedLocation) {
//         return;
//       }

//       if (
//         isAdministrativeLocation(
//           selectedLocation
//         )
//       ) {
//         return;
//       }

//       if (
//         category === "tourist" &&
//         touristPlaces.length > 0
//       ) {
//         return;
//       }

//       if (
//         [
//           "railway",
//           "bus",
//           "airport",
//         ].includes(category) &&
//         transportPlaces.length > 0
//       ) {
//         return;
//       }

//       if (
//         category === "hotel" &&
//         hotelPlaces.length > 0
//       ) {
//         return;
//       }

//       if (
//         category === "food" &&
//         foodPlaces.length > 0
//       ) {
//         return;
//       }

//       await loadActiveCategory(
//         category
//       );
//     };

//   const handleTouristSelect =
//     (place) => {
//       setSelectedTouristPlace(
//         place
//       );

//       setSelectedTransport(
//         null
//       );

//       setSelectedHotel(null);
//       setSelectedFood(null);

//       setActiveCategory(
//         "tourist"
//       );

//       setRouteData(null);
//       setRouteError("");
//       setError("");
//     };

//   const handleHotelSelect =
//     (hotel) => {
//       setSelectedHotel(hotel);
//       setSelectedTouristPlace(
//         null
//       );
//       setSelectedTransport(
//         null
//       );
//       setSelectedFood(null);

//       setActiveCategory("hotel");

//       setRouteData(null);
//       setRouteError("");
//       setError("");
//     };

//   const handleFoodSelect =
//     (food) => {
//       setSelectedFood(food);
//       setSelectedTouristPlace(
//         null
//       );
//       setSelectedTransport(
//         null
//       );
//       setSelectedHotel(null);

//       setActiveCategory("food");

//       setRouteData(null);
//       setRouteError("");
//       setError("");
//     };

//   const handleTransportSelect =
//     (transport) => {
//       setSelectedTransport(
//         transport
//       );

//       setSelectedTouristPlace(
//         null
//       );

//       setSelectedHotel(null);
//       setSelectedFood(null);

//       if (
//         transport.shortType ===
//         "railway"
//       ) {
//         setActiveCategory(
//           "railway"
//         );
//       }

//       if (
//         transport.shortType ===
//         "bus"
//       ) {
//         setActiveCategory(
//           "bus"
//         );
//       }

//       if (
//         transport.shortType ===
//         "airport"
//       ) {
//         setActiveCategory(
//           "airport"
//         );
//       }

//       setRouteData(null);
//       setRouteError("");
//       setError("");
//     };

//   const handleClear = () => {
//     setSearchText("");
//     setSearchResults([]);
//     setSelectedLocation(null);

//     resetNearbyData();

//     setRouteData(null);
//     setRouteError("");

//     setSearchFocused(false);
//     setError("");

//     setActiveCategory(
//       "tourist"
//     );
//   };

//   const filteredTransport =
//     useMemo(() => {
//       if (
//         activeCategory ===
//         "railway"
//       ) {
//         return transportPlaces.filter(
//           (item) =>
//             item.shortType ===
//             "railway"
//         );
//       }

//       if (
//         activeCategory ===
//         "bus"
//       ) {
//         return transportPlaces.filter(
//           (item) =>
//             item.shortType ===
//             "bus"
//         );
//       }

//       if (
//         activeCategory ===
//         "airport"
//       ) {
//         return transportPlaces.filter(
//           (item) =>
//             item.shortType ===
//             "airport"
//         );
//       }

//       return transportPlaces;
//     }, [
//       activeCategory,
//       transportPlaces,
//     ]);

//   const activeList =
//     useMemo(() => {
//       if (
//         activeCategory ===
//         "tourist"
//       ) {
//         return touristPlaces;
//       }

//       if (
//         activeCategory ===
//           "railway" ||
//         activeCategory ===
//           "bus" ||
//         activeCategory ===
//           "airport"
//       ) {
//         return filteredTransport;
//       }

//       if (
//         activeCategory ===
//         "hotel"
//       ) {
//         return hotelPlaces;
//       }

//       if (
//         activeCategory ===
//         "food"
//       ) {
//         return foodPlaces;
//       }

//       return [];
//     }, [
//       activeCategory,
//       touristPlaces,
//       filteredTransport,
//       hotelPlaces,
//       foodPlaces,
//     ]);

//   const railwayCount =
//     transportPlaces.filter(
//       (item) =>
//         item.shortType ===
//         "railway"
//     ).length;

//   const busCount =
//     transportPlaces.filter(
//       (item) =>
//         item.shortType ===
//         "bus"
//     ).length;

//   const airportCount =
//     transportPlaces.filter(
//       (item) =>
//         item.shortType ===
//         "airport"
//     ).length;

//   const getTransportIcon =
//     (shortType) => {
//       if (
//         shortType ===
//         "railway"
//       ) {
//         return railwayIcon;
//       }

//       if (
//         shortType ===
//         "bus"
//       ) {
//         return busIcon;
//       }

//       return airportIcon;
//     };

//   const getCategoryTitle =
//     () => {
//       if (
//         activeCategory ===
//         "tourist"
//       ) {
//         return "Tourist Places";
//       }

//       if (
//         activeCategory ===
//         "railway"
//       ) {
//         return "Railway Stations";
//       }

//       if (
//         activeCategory ===
//         "bus"
//       ) {
//         return "Bus Locations";
//       }

//       if (
//         activeCategory ===
//         "airport"
//       ) {
//         return "Airports";
//       }

//       if (
//         activeCategory ===
//         "hotel"
//       ) {
//         return "Hotels";
//       }

//       return "Food & Restaurants";
//     };

//   const activeCategoryLoading =
//     activeCategory ===
//       "tourist"
//       ? placesLoading
//       : [
//           "railway",
//           "bus",
//           "airport",
//         ].includes(
//           activeCategory
//         )
//       ? transportLoading
//       : activeCategory ===
//         "hotel"
//       ? hotelsLoading
//       : foodLoading;

//   return (
//     <div className="interactive-map-page">
//       <header className="interactive-map-header">
//         <button
//           type="button"
//           className="map-back-button"
//           onClick={() =>
//             navigate("/")
//           }
//         >
//           <span className="back-arrow">
//             ←
//           </span>

//           <span>
//             Back
//           </span>
//         </button>

//         <div className="map-heading">
//           <span className="map-eyebrow">
//             EXPLORE INDIA
//           </span>

//           <h1>
//             Interactive Map
//           </h1>

//           <p>
//             Search a location and explore nearby places, transport, hotels and food.
//           </p>
//         </div>
//       </header>

//       <section className="map-search-section">
//         <form
//           className="map-search-form"
//           onSubmit={
//             handleSearch
//           }
//         >
//           <div className="search-input-wrapper">
//             <span className="search-symbol">
//               Search
//             </span>

//             <input
//               type="text"
//               value={searchText}
//               onChange={(event) =>
//                 setSearchText(
//                   event.target.value
//                 )
//               }
//               onFocus={() =>
//                 setSearchFocused(
//                   true
//                 )
//               }
//               placeholder="Search city, state, UT, landmark or place"
//               autoComplete="off"
//             />

//             {searchText && (
//               <button
//                 type="button"
//                 className="clear-search-button"
//                 onClick={
//                   handleClear
//                 }
//               >
//                 Clear
//               </button>
//             )}
//           </div>

//           <button
//             type="submit"
//             className="map-search-button"
//             disabled={
//               searchLoading
//             }
//           >
//             {searchLoading
//               ? "Searching..."
//               : "Search"}
//           </button>
//         </form>

//         {searchFocused &&
//           searchResults.length ===
//             0 &&
//           administrativeSuggestions.length >
//             0 && (
//             <div className="suggestion-dropdown">
//               <div className="suggestion-header">
//                 <div>
//                   <span>
//                     QUICK SEARCH
//                   </span>

//                   <strong>
//                     States & Union Territories
//                   </strong>
//                 </div>

//                 <small>
//                   36 locations
//                 </small>
//               </div>

//               <div className="suggestion-grid">
//                 {administrativeSuggestions.map(
//                   (item) => (
//                     <button
//                       type="button"
//                       key={
//                         item.name
//                       }
//                       className="admin-suggestion"
//                       onMouseDown={(
//                         event
//                       ) =>
//                         event.preventDefault()
//                       }
//                       onClick={() =>
//                         handleAdminSuggestion(
//                           item
//                         )
//                       }
//                     >
//                       <span className="suggestion-name">
//                         {item.name}
//                       </span>

//                       <span
//                         className={
//                           item.type ===
//                           "State"
//                             ? "suggestion-type state-type"
//                             : "suggestion-type ut-type"
//                         }
//                       >
//                         {item.type ===
//                         "State"
//                           ? "STATE"
//                           : "UT"}
//                       </span>
//                     </button>
//                   )
//                 )}
//               </div>

//               {!searchText && (
//                 <div className="suggestion-footer">
//                   Start typing to filter states and union territories.
//                 </div>
//               )}
//             </div>
//           )}

//         {searchResults.length >
//           0 && (
//           <div className="search-results-dropdown">
//             <div className="search-results-heading">
//               <span>
//                 LOCATION RESULTS
//               </span>

//               <small>
//                 {searchResults.length} found
//               </small>
//             </div>

//             {searchResults.map(
//               (
//                 location,
//                 index
//               ) => (
//                 <button
//                   type="button"
//                   key={`${location.place_id}-${index}`}
//                   className="map-result-item"
//                   onClick={() =>
//                     handleResultClick(
//                       location
//                     )
//                   }
//                 >
//                   <div className="result-main">
//                     <strong>
//                       {location.name ||
//                         location.display_name
//                           ?.split(",")[0] ||
//                         "Location"}
//                     </strong>

//                     <span>
//                       {location.type ||
//                         "place"}
//                     </span>
//                   </div>

//                   <div className="result-address">
//                     {
//                       location.display_name
//                     }
//                   </div>
//                 </button>
//               )
//             )}
//           </div>
//         )}

//         {error && (
//           <div className="map-error">
//             {error}
//           </div>
//         )}
//       </section>

//       <section className="map-category-bar">
//         <div className="category-heading">
//           <span>
//             EXPLORE NEARBY
//           </span>

//           <small>
//             {selectedLocation
//               ? selectedLocation.name
//               : "Select a location"}
//           </small>
//         </div>

//         <div className="map-categories">
//           <button
//             type="button"
//             className={
//               activeCategory ===
//               "tourist"
//                 ? "category-button active"
//                 : "category-button"
//             }
//             onClick={() =>
//               handleCategoryChange(
//                 "tourist"
//               )
//             }
//           >
//             <span>
//               Tourist Places
//             </span>

//             <strong>
//               {touristPlaces.length}
//             </strong>
//           </button>

//           <button
//             type="button"
//             className={
//               activeCategory ===
//               "railway"
//                 ? "category-button active"
//                 : "category-button"
//             }
//             onClick={() =>
//               handleCategoryChange(
//                 "railway"
//               )
//             }
//           >
//             <span>
//               Railway
//             </span>

//             <strong>
//               {railwayCount}
//             </strong>
//           </button>

//           <button
//             type="button"
//             className={
//               activeCategory ===
//               "bus"
//                 ? "category-button active"
//                 : "category-button"
//             }
//             onClick={() =>
//               handleCategoryChange(
//                 "bus"
//               )
//             }
//           >
//             <span>
//               Bus
//             </span>

//             <strong>
//               {busCount}
//             </strong>
//           </button>

//           <button
//             type="button"
//             className={
//               activeCategory ===
//               "airport"
//                 ? "category-button active"
//                 : "category-button"
//             }
//             onClick={() =>
//               handleCategoryChange(
//                 "airport"
//               )
//             }
//           >
//             <span>
//               Airport
//             </span>

//             <strong>
//               {airportCount}
//             </strong>
//           </button>

//           <button
//             type="button"
//             className={
//               activeCategory ===
//               "hotel"
//                 ? "category-button active"
//                 : "category-button"
//             }
//             onClick={() =>
//               handleCategoryChange(
//                 "hotel"
//               )
//             }
//           >
//             <span>
//               Hotels
//             </span>

//             <strong>
//               {hotelPlaces.length}
//             </strong>
//           </button>

//           <button
//             type="button"
//             className={
//               activeCategory ===
//               "food"
//                 ? "category-button active"
//                 : "category-button"
//             }
//             onClick={() =>
//               handleCategoryChange(
//                 "food"
//               )
//             }
//           >
//             <span>
//               Food
//             </span>

//             <strong>
//               {foodPlaces.length}
//             </strong>
//           </button>
//         </div>
//       </section>

//       <main className="map-content-layout">
//         <section className="map-panel">
//           <div className="map-panel-header">
//             <div>
//               <span>
//                 INDIA LOCATION MAP
//               </span>

//               <h2>
//                 {selectedLocation
//                   ? selectedLocation.name ||
//                     "Selected Location"
//                   : "India Explorer"}
//               </h2>
//             </div>

//             <div className="map-status">
//               {activeCategory ===
//               "tourist"
//                 ? "Tourist Places"
//                 : activeCategory ===
//                   "railway"
//                 ? "Railway"
//                 : activeCategory ===
//                   "bus"
//                 ? "Bus"
//                 : activeCategory ===
//                   "airport"
//                 ? "Airport"
//                 : activeCategory ===
//                   "hotel"
//                 ? "Hotels"
//                 : "Food"}
//             </div>
//           </div>

//           <div className="map-view-wrapper">
//             <MapContainer
//               center={
//                 INDIA_CENTER
//               }
//               zoom={5}
//               minZoom={4}
//               maxZoom={18}
//               maxBounds={
//                 INDIA_BOUNDS
//               }
//               maxBoundsViscosity={1}
//               scrollWheelZoom={true}
//               className="interactive-leaflet-map"
//             >
//               <TileLayer
//                 attribution="&copy; OpenStreetMap contributors"
//                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               />

//               <LocationMapMover
//                 location={
//                   selectedLocation
//                 }
//               />

//               <FeatureMover
//                 feature={
//                   selectedTouristPlace ||
//                   selectedTransport ||
//                   selectedHotel ||
//                   selectedFood
//                 }
//               />

//               <RouteMapMover
//                 routeData={
//                   routeData
//                 }
//               />

//               {routeData?.geometry
//                 ?.coordinates && (
//                 <Polyline
//                   positions={routeData.geometry.coordinates
//                     .map(
//                       ([
//                         lon,
//                         lat,
//                       ]) => [
//                         Number(
//                           lat
//                         ),
//                         Number(
//                           lon
//                         ),
//                       ]
//                     )
//                     .filter(
//                       ([
//                         lat,
//                         lon,
//                       ]) =>
//                         Number.isFinite(
//                           lat
//                         ) &&
//                         Number.isFinite(
//                           lon
//                         )
//                     )}
//                   pathOptions={{
//                     color:
//                       "#2563eb",
//                     weight: 5,
//                     opacity: 0.85,
//                     lineCap:
//                       "round",
//                     lineJoin:
//                       "round",
//                   }}
//                 />
//               )}

//               {selectedLocation && (
//                 <Marker
//                   position={[
//                     Number(
//                       selectedLocation.lat
//                     ),
//                     Number(
//                       selectedLocation.lon
//                     ),
//                   ]}
//                   icon={
//                     mainLocationIcon
//                   }
//                 >
//                   <Popup>
//                     <div className="location-popup">
//                       <div className="popup-line"></div>

//                       <strong>
//                         {
//                           selectedLocation.name ||
//                           "Selected Location"
//                         }
//                       </strong>

//                       <p>
//                         {
//                           selectedLocation.display_name
//                         }
//                       </p>
//                     </div>
//                   </Popup>
//                 </Marker>
//               )}

//               {activeCategory ===
//                 "tourist" &&
//                 touristPlaces.map(
//                   (place) => (
//                     <Marker
//                       key={
//                         place.id
//                       }
//                       position={[
//                         Number(
//                           place.lat
//                         ),
//                         Number(
//                           place.lon
//                         ),
//                       ]}
//                       icon={
//                         touristPlaceIcon
//                       }
//                       eventHandlers={{
//                         click: () =>
//                           handleTouristSelect(
//                             place
//                           ),
//                       }}
//                     >
//                       <Popup>
//                         <div className="tourist-popup">
//                           <div className="popup-line"></div>

//                           <strong>
//                             {
//                               place.name
//                             }
//                           </strong>

//                           <span>
//                             {
//                               place.category
//                             }
//                           </span>

//                           <p>
//                             {
//                               place.distanceKm
//                             }{" "}
//                             km away
//                           </p>
//                         </div>
//                       </Popup>
//                     </Marker>
//                   )
//                 )}

//               {(activeCategory ===
//                 "railway" ||
//                 activeCategory ===
//                   "bus" ||
//                 activeCategory ===
//                   "airport") &&
//                 filteredTransport.map(
//                   (item) => (
//                     <Marker
//                       key={
//                         item.id
//                       }
//                       position={[
//                         Number(
//                           item.lat
//                         ),
//                         Number(
//                           item.lon
//                         ),
//                       ]}
//                       icon={getTransportIcon(
//                         item.shortType
//                       )}
//                       eventHandlers={{
//                         click: () =>
//                           handleTransportSelect(
//                             item
//                           ),
//                       }}
//                     >
//                       <Popup>
//                         <div className="transport-popup">
//                           <div className="popup-line"></div>

//                           <strong>
//                             {
//                               item.name
//                             }
//                           </strong>

//                           <span>
//                             {
//                               item.category
//                             }
//                           </span>

//                           <p>
//                             {
//                               item.distanceKm
//                             }{" "}
//                             km away
//                           </p>
//                         </div>
//                       </Popup>
//                     </Marker>
//                   )
//                 )}

//               {activeCategory ===
//                 "hotel" &&
//                 hotelPlaces.map(
//                   (item) => (
//                     <Marker
//                       key={
//                         item.id
//                       }
//                       position={[
//                         Number(
//                           item.lat
//                         ),
//                         Number(
//                           item.lon
//                         ),
//                       ]}
//                       icon={
//                         hotelIcon
//                       }
//                       eventHandlers={{
//                         click: () =>
//                           handleHotelSelect(
//                             item
//                           ),
//                       }}
//                     >
//                       <Popup>
//                         <div className="transport-popup">
//                           <div className="popup-line"></div>

//                           <strong>
//                             {
//                               item.name
//                             }
//                           </strong>

//                           <span>
//                             {
//                               item.type ||
//                               "Hotel"
//                             }
//                           </span>

//                           <p>
//                             {
//                               item.distanceKm
//                             }{" "}
//                             km away
//                           </p>
//                         </div>
//                       </Popup>
//                     </Marker>
//                   )
//                 )}

//               {activeCategory ===
//                 "food" &&
//                 foodPlaces.map(
//                   (item) => (
//                     <Marker
//                       key={
//                         item.id
//                       }
//                       position={[
//                         Number(
//                           item.lat
//                         ),
//                         Number(
//                           item.lon
//                         ),
//                       ]}
//                       icon={
//                         foodIcon
//                       }
//                       eventHandlers={{
//                         click: () =>
//                           handleFoodSelect(
//                             item
//                           ),
//                       }}
//                     >
//                       <Popup>
//                         <div className="transport-popup">
//                           <div className="popup-line"></div>

//                           <strong>
//                             {
//                               item.name
//                             }
//                           </strong>

//                           <span>
//                             {
//                               item.type ||
//                               "Food"
//                             }
//                           </span>

//                           <p>
//                             {
//                               item.distanceKm
//                             }{" "}
//                             km away
//                           </p>
//                         </div>
//                       </Popup>
//                     </Marker>
//                   )
//                 )}
//             </MapContainer>

//             {!selectedLocation && (
//               <div className="map-empty-message">
//                 <div className="map-empty-inner">
//                   <div className="empty-map-line"></div>

//                   <h3>
//                     Search an Indian location
//                   </h3>

//                   <p>
//                     Search a city or place to
//                     explore nearby information.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {activeCategoryLoading && (
//               <div className="places-loading-overlay">
//                 <div className="loading-spinner"></div>

//                 <span>
//                   Loading nearby information...
//                 </span>
//               </div>
//             )}
//           </div>
//         </section>

//         <aside className="location-panel">
//           {selectedTouristPlace && (
//             <>
//               <div className="place-detail-header">
//                 <span>
//                   TOURIST PLACE
//                 </span>

//                 <h2>
//                   {
//                     selectedTouristPlace.name
//                   }
//                 </h2>

//                 <p>
//                   {
//                     selectedTouristPlace.category
//                   }
//                 </p>
//               </div>

//               <div className="place-detail-content">
//                 <div className="place-detail-box">
//                   <span>
//                     DISTANCE
//                   </span>

//                   <strong>
//                     {
//                       selectedTouristPlace.distanceKm
//                     }{" "}
//                     km
//                   </strong>
//                 </div>

//                 <div className="place-detail-box">
//                   <span>
//                     CATEGORY
//                   </span>

//                   <strong>
//                     {
//                       selectedTouristPlace.category
//                     }
//                   </strong>
//                 </div>

//                 {selectedTouristPlace.address && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       ADDRESS
//                     </span>

//                     <strong>
//                       {
//                         selectedTouristPlace.address
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedTouristPlace.openingHours && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       OPENING HOURS
//                     </span>

//                     <strong>
//                       {
//                         selectedTouristPlace.openingHours
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {renderRouteSection(
//                   selectedTouristPlace
//                 )}

//                 <button
//                   type="button"
//                   className="back-to-location-button"
//                   onClick={() => {
//                     setSelectedTouristPlace(
//                       null
//                     );

//                     setRouteData(
//                       null
//                     );

//                     setRouteError(
//                       ""
//                     );
//                   }}
//                 >
//                   Back to tourist places
//                 </button>
//               </div>
//             </>
//           )}

//           {selectedHotel && (
//             <>
//               <div className="place-detail-header transport-detail-header">
//                 <span>
//                   HOTEL / STAY
//                 </span>

//                 <h2>
//                   {
//                     selectedHotel.name
//                   }
//                 </h2>

//                 <p>
//                   Nearby accommodation
//                 </p>
//               </div>

//               <div className="place-detail-content">
//                 <div className="place-detail-box">
//                   <span>
//                     DISTANCE
//                   </span>

//                   <strong>
//                     {
//                       selectedHotel.distanceKm
//                     }{" "}
//                     km
//                   </strong>
//                 </div>

//                 <div className="place-detail-box">
//                   <span>
//                     TYPE
//                   </span>

//                   <strong>
//                     {
//                       selectedHotel.type ||
//                       "Hotel"
//                     }
//                   </strong>
//                 </div>

//                 {selectedHotel.stars && (
//                   <div className="place-detail-box">
//                     <span>
//                       STARS
//                     </span>

//                     <strong>
//                       {
//                         selectedHotel.stars
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedHotel.operator && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       OPERATOR
//                     </span>

//                     <strong>
//                       {
//                         selectedHotel.operator
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedHotel.phone && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       PHONE
//                     </span>

//                     <strong>
//                       {
//                         selectedHotel.phone
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedHotel.address && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       ADDRESS
//                     </span>

//                     <strong>
//                       {
//                         selectedHotel.address
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedHotel.website && (
//                   <a
//                     href={
//                       selectedHotel.website
//                     }
//                     target="_blank"
//                     rel="noreferrer"
//                     className="back-to-location-button"
//                     style={{
//                       display:
//                         "block",
//                       textAlign:
//                         "center",
//                       textDecoration:
//                         "none",
//                     }}
//                   >
//                     Official Website
//                   </a>
//                 )}

//                 {renderRouteSection(
//                   selectedHotel
//                 )}

//                 <button
//                   type="button"
//                   className="back-to-location-button"
//                   onClick={() => {
//                     setSelectedHotel(
//                       null
//                     );

//                     setRouteData(
//                       null
//                     );

//                     setRouteError(
//                       ""
//                     );
//                   }}
//                 >
//                   Back to hotel list
//                 </button>
//               </div>
//             </>
//           )}

//           {selectedFood && (
//             <>
//               <div className="place-detail-header transport-detail-header">
//                 <span>
//                   FOOD & RESTAURANTS
//                 </span>

//                 <h2>
//                   {
//                     selectedFood.name
//                   }
//                 </h2>

//                 <p>
//                   Nearby food location
//                 </p>
//               </div>

//               <div className="place-detail-content">
//                 <div className="place-detail-box">
//                   <span>
//                     DISTANCE
//                   </span>

//                   <strong>
//                     {
//                       selectedFood.distanceKm
//                     }{" "}
//                     km
//                   </strong>
//                 </div>

//                 <div className="place-detail-box">
//                   <span>
//                     TYPE
//                   </span>

//                   <strong>
//                     {
//                       selectedFood.type ||
//                       "Food"
//                     }
//                   </strong>
//                 </div>

//                 {selectedFood.cuisine && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       CUISINE
//                     </span>

//                     <strong>
//                       {
//                         selectedFood.cuisine
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedFood.openingHours && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       OPENING HOURS
//                     </span>

//                     <strong>
//                       {
//                         selectedFood.openingHours
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedFood.phone && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       PHONE
//                     </span>

//                     <strong>
//                       {
//                         selectedFood.phone
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedFood.takeaway && (
//                   <div className="place-detail-box">
//                     <span>
//                       TAKEAWAY
//                     </span>

//                     <strong>
//                       {
//                         selectedFood.takeaway
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedFood.delivery && (
//                   <div className="place-detail-box">
//                     <span>
//                       DELIVERY
//                     </span>

//                     <strong>
//                       {
//                         selectedFood.delivery
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedFood.website && (
//                   <a
//                     href={
//                       selectedFood.website
//                     }
//                     target="_blank"
//                     rel="noreferrer"
//                     className="back-to-location-button"
//                     style={{
//                       display:
//                         "block",
//                       textAlign:
//                         "center",
//                       textDecoration:
//                         "none",
//                     }}
//                   >
//                     Official Website
//                   </a>
//                 )}

//                 {renderRouteSection(
//                   selectedFood
//                 )}

//                 <button
//                   type="button"
//                   className="back-to-location-button"
//                   onClick={() => {
//                     setSelectedFood(
//                       null
//                     );

//                     setRouteData(
//                       null
//                     );

//                     setRouteError(
//                       ""
//                     );
//                   }}
//                 >
//                   Back to food list
//                 </button>
//               </div>
//             </>
//           )}

//           {selectedTransport && (
//             <>
//               <div className="place-detail-header transport-detail-header">
//                 <span>
//                   {
//                     selectedTransport.category
//                   }
//                 </span>

//                 <h2>
//                   {
//                     selectedTransport.name
//                   }
//                 </h2>

//                 <p>
//                   Nearby transport location
//                 </p>
//               </div>

//               <div className="place-detail-content">
//                 <div className="place-detail-box">
//                   <span>
//                     DISTANCE
//                   </span>

//                   <strong>
//                     {
//                       selectedTransport.distanceKm
//                     }{" "}
//                     km
//                   </strong>
//                 </div>

//                 <div className="place-detail-box">
//                   <span>
//                     TYPE
//                   </span>

//                   <strong>
//                     {
//                       selectedTransport.category
//                     }
//                   </strong>
//                 </div>

//                 {selectedTransport.operator && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       OPERATOR
//                     </span>

//                     <strong>
//                       {
//                         selectedTransport.operator
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedTransport.network && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       NETWORK
//                     </span>

//                     <strong>
//                       {
//                         selectedTransport.network
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedTransport.iata && (
//                   <div className="place-detail-box">
//                     <span>
//                       IATA
//                     </span>

//                     <strong>
//                       {
//                         selectedTransport.iata
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedTransport.icao && (
//                   <div className="place-detail-box">
//                     <span>
//                       ICAO
//                     </span>

//                     <strong>
//                       {
//                         selectedTransport.icao
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedTransport.uicRef && (
//                   <div className="place-detail-box">
//                     <span>
//                       UIC
//                     </span>

//                     <strong>
//                       {
//                         selectedTransport.uicRef
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedTransport.ref && (
//                   <div className="place-detail-box">
//                     <span>
//                       Reference
//                     </span>

//                     <strong>
//                       {
//                         selectedTransport.ref
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedTransport.address && (
//                   <div className="place-detail-box full-width">
//                     <span>
//                       ADDRESS
//                     </span>

//                     <strong>
//                       {
//                         selectedTransport.address
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {renderRouteSection(
//                   selectedTransport
//                 )}

//                 <button
//                   type="button"
//                   className="back-to-location-button"
//                   onClick={() => {
//                     setSelectedTransport(
//                       null
//                     );

//                     setRouteData(
//                       null
//                     );

//                     setRouteError(
//                       ""
//                     );
//                   }}
//                 >
//                   Back to transport list
//                 </button>
//               </div>
//             </>
//           )}

//           {!selectedTouristPlace &&
//             !selectedTransport &&
//             !selectedHotel &&
//             !selectedFood && (
//             <>
//               <div className="location-panel-top">
//                 <span className="panel-eyebrow">
//                   {activeCategory ===
//                   "tourist"
//                     ? "TOURIST PLACES"
//                     : activeCategory ===
//                       "railway"
//                     ? "RAILWAY"
//                     : activeCategory ===
//                       "bus"
//                     ? "BUS"
//                     : activeCategory ===
//                       "airport"
//                     ? "AIRPORT"
//                     : activeCategory ===
//                       "hotel"
//                     ? "HOTELS"
//                     : "FOOD & RESTAURANTS"}
//                 </span>

//                 <h2>
//                   {selectedLocation
//                     ? selectedLocation.name ||
//                       "Selected Location"
//                     : "No location selected"}
//                 </h2>

//                 <p>
//                   {selectedLocation
//                     ? "Explore nearby information from this location."
//                     : "Search a location to begin."}
//                 </p>
//               </div>

//               {selectedLocation &&
//                 !selectedLocationIsAdministrative && (
//                   <div className="radius-section">
//                     <div className="radius-heading">
//                       <span>
//                         SEARCH RADIUS
//                       </span>

//                       <strong>
//                         {radius} km
//                       </strong>
//                     </div>

//                     <div className="radius-options">
//                       {[5, 10, 25].map(
//                         (value) => (
//                           <button
//                             type="button"
//                             key={
//                               value
//                             }
//                             className={
//                               radius ===
//                               value
//                                 ? "radius-button active"
//                                 : "radius-button"
//                             }
//                             onClick={() =>
//                               handleRadiusChange(
//                                 value
//                               )
//                             }
//                           >
//                             {value} km
//                           </button>
//                         )
//                       )}
//                     </div>
//                   </div>
//                 )}

//               {selectedLocation &&
//                 selectedLocationIsAdministrative && (
//                   <div className="administrative-note">
//                     <span>
//                       STATE / UNION TERRITORY
//                     </span>

//                     <p>
//                       This is an administrative
//                       area. Search a city or landmark
//                       inside it to explore nearby
//                       tourist, transport, hotel and food locations.
//                     </p>
//                   </div>
//                 )}

//               {selectedLocation &&
//                 !selectedLocationIsAdministrative && (
//                   <div className="nearby-section">
//                     <div className="nearby-heading">
//                       <div>
//                         <span>
//                           NEARBY INFORMATION
//                         </span>

//                         <h3>
//                           {
//                             getCategoryTitle()
//                           }
//                         </h3>
//                       </div>

//                       <strong>
//                         {
//                           activeList.length
//                         }
//                       </strong>
//                     </div>

//                     {activeCategoryLoading ? (
//                       <div className="places-inline-loading">
//                         Loading information...
//                       </div>
//                     ) : activeList.length >
//                       0 ? (
//                       <div className="tourist-place-list">
//                         {activeList.map(
//                           (
//                             item,
//                             index
//                           ) => {
//                             const isTransport =
//                               [
//                                 "railway",
//                                 "bus",
//                                 "airport",
//                               ].includes(
//                                 activeCategory
//                               );

//                             const isHotel =
//                               activeCategory ===
//                               "hotel";

//                             return (
//                               <button
//                                 type="button"
//                                 key={
//                                   item.id
//                                 }
//                                 className="tourist-place-card"
//                                 onClick={() => {
//                                   if (
//                                     isTransport
//                                   ) {
//                                     handleTransportSelect(
//                                       item
//                                     );
//                                   } else if (
//                                     isHotel
//                                   ) {
//                                     handleHotelSelect(
//                                       item
//                                     );
//                                   } else if (
//                                     activeCategory ===
//                                     "food"
//                                   ) {
//                                     handleFoodSelect(
//                                       item
//                                     );
//                                   } else {
//                                     handleTouristSelect(
//                                       item
//                                     );
//                                   }
//                                 }}
//                               >
//                                 <div className="place-card-left">
//                                   <span className="place-number">
//                                     {String(
//                                       index +
//                                         1
//                                     ).padStart(
//                                       2,
//                                       "0"
//                                     )}
//                                   </span>
//                                 </div>

//                                 <div className="place-card-content">
//                                   <strong>
//                                     {
//                                       item.name
//                                     }
//                                   </strong>

//                                   <span>
//                                     {
//                                       item.category
//                                     }
//                                   </span>

//                                   <small>
//                                     {
//                                       item.distanceKm
//                                     }{" "}
//                                     km away
//                                   </small>
//                                 </div>

//                                 <span className="place-card-arrow">
//                                   →
//                                 </span>
//                               </button>
//                             );
//                           }
//                         )}
//                       </div>
//                     ) : (
//                       <div className="no-places-state">
//                         <div className="empty-location-line"></div>

//                         <p>
//                           No mapped{" "}
//                           {activeCategory ===
//                           "tourist"
//                             ? "tourist places"
//                             : activeCategory ===
//                               "railway"
//                             ? "railway stations"
//                             : activeCategory ===
//                               "bus"
//                             ? "bus locations"
//                             : activeCategory ===
//                               "airport"
//                             ? "airports"
//                             : activeCategory ===
//                               "hotel"
//                             ? "hotels"
//                             : "food locations"}{" "}
//                           were found within this radius.
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 )}

//               {selectedLocation && (
//                 <div className="location-information">
//                   <div className="info-block full-width">
//                     <span>
//                       Full Address
//                     </span>

//                     <strong>
//                       {
//                         selectedLocation.display_name
//                       }
//                     </strong>
//                   </div>

//                   <div className="info-block">
//                     <span>
//                       City
//                     </span>

//                     <strong>
//                       {
//                         locationDetails.city ||
//                         "Not available"
//                       }
//                     </strong>
//                   </div>

//                   <div className="info-block">
//                     <span>
//                       District
//                     </span>

//                     <strong>
//                       {
//                         locationDetails.district ||
//                         "Not available"
//                       }
//                     </strong>
//                   </div>

//                   <div className="info-block">
//                     <span>
//                       State
//                     </span>

//                     <strong>
//                       {
//                         locationDetails.state ||
//                         "Not available"
//                       }
//                     </strong>
//                   </div>

//                   <div className="info-block">
//                     <span>
//                       Country
//                     </span>

//                     <strong>
//                       {
//                         locationDetails.country ||
//                         "India"
//                       }
//                     </strong>
//                   </div>
//                 </div>
//               )}
//             </>
//           )}
//         </aside>
//       </main>
//     </div>
//   );
// }

// export default InteractiveMap;


import React, {
  useMemo,
  useState,
} from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import { useNavigate } from "react-router-dom";

import "leaflet/dist/leaflet.css";
import "./InteractiveMap.css";

const INDIA_CENTER = [
  22.9734,
  78.6569,
];

const INDIA_BOUNDS = [
  [6.0, 67.5],
  [37.5, 99.0],
];

const API_BASE_URL =
  "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/map";

const mainLocationIcon = L.divIcon({
  className:
    "main-location-marker-wrapper",

  html: `
    <div class="main-location-marker">
      <div class="main-location-dot"></div>
    </div>
  `,

  iconSize: [34, 44],
  iconAnchor: [17, 42],
  popupAnchor: [0, -40],
});

const touristPlaceIcon = L.divIcon({
  className:
    "tourist-marker-wrapper",

  html: `
    <div class="tourist-marker">
      <span></span>
    </div>
  `,

  iconSize: [22, 22],
  iconAnchor: [11, 11],
  popupAnchor: [0, -12],
});

const railwayIcon = L.divIcon({
  className:
    "transport-marker-wrapper",

  html: `
    <div class="transport-marker railway-marker">
      R
    </div>
  `,

  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -13],
});

const busIcon = L.divIcon({
  className:
    "transport-marker-wrapper",

  html: `
    <div class="transport-marker bus-marker">
      B
    </div>
  `,

  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -13],
});

const airportIcon = L.divIcon({
  className:
    "transport-marker-wrapper",

  html: `
    <div class="transport-marker airport-marker">
      A
    </div>
  `,

  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -13],
});

const hotelIcon = L.divIcon({
  className:
    "transport-marker-wrapper",

  html: `
    <div class="transport-marker hotel-marker">
      H
    </div>
  `,

  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -13],
});

const foodIcon = L.divIcon({
  className:
    "transport-marker-wrapper",

  html: `
    <div class="transport-marker food-marker">
      F
    </div>
  `,

  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -13],
});

function LocationMapMover({
  location,
}) {
  const map = useMap();

  React.useEffect(() => {
    if (!location) {
      return;
    }

    const lat = Number(location.lat);
    const lon = Number(location.lon);

    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lon)
    ) {
      return;
    }

    const locationType =
      String(
        location.type || ""
      ).toLowerCase();

    const isAdministrative =
      locationType === "administrative" ||
      locationType === "state" ||
      locationType === "boundary";

    const zoomLevel =
      isAdministrative ? 7 : 13;

    map.flyTo(
      [lat, lon],
      zoomLevel,
      {
        duration: 1.4,
        easeLinearity: 0.25,
      }
    );
  }, [location, map]);

  return null;
}

function FeatureMover({
  feature,
}) {
  const map = useMap();

  React.useEffect(() => {
    if (!feature) {
      return;
    }

    const lat = Number(feature.lat);
    const lon = Number(feature.lon);

    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lon)
    ) {
      return;
    }

    map.flyTo(
      [lat, lon],
      15,
      {
        duration: 1.1,
        easeLinearity: 0.25,
      }
    );
  }, [feature, map]);

  return null;
}

function RouteMapMover({
  routeData,
}) {
  const map = useMap();

  React.useEffect(() => {
    const coordinates =
      routeData?.geometry?.coordinates;

    if (
      !Array.isArray(coordinates) ||
      coordinates.length === 0
    ) {
      return;
    }

    const routePoints = coordinates
      .map(([lon, lat]) => [
        Number(lat),
        Number(lon),
      ])
      .filter(
        ([lat, lon]) =>
          Number.isFinite(lat) &&
          Number.isFinite(lon)
      );

    if (routePoints.length < 2) {
      return;
    }

    map.fitBounds(
      routePoints,
      {
        padding: [50, 50],
        maxZoom: 15,
        animate: true,
        duration: 0.9,
      }
    );
  }, [routeData, map]);

  return null;
}

const INDIA_ADMINISTRATIVE_UNITS = [
  {
    name: "Andhra Pradesh",
    type: "State",
  },
  {
    name: "Arunachal Pradesh",
    type: "State",
  },
  {
    name: "Assam",
    type: "State",
  },
  {
    name: "Bihar",
    type: "State",
  },
  {
    name: "Chhattisgarh",
    type: "State",
  },
  {
    name: "Goa",
    type: "State",
  },
  {
    name: "Gujarat",
    type: "State",
  },
  {
    name: "Haryana",
    type: "State",
  },
  {
    name: "Himachal Pradesh",
    type: "State",
  },
  {
    name: "Jharkhand",
    type: "State",
  },
  {
    name: "Karnataka",
    type: "State",
  },
  {
    name: "Kerala",
    type: "State",
  },
  {
    name: "Madhya Pradesh",
    type: "State",
  },
  {
    name: "Maharashtra",
    type: "State",
  },
  {
    name: "Manipur",
    type: "State",
  },
  {
    name: "Meghalaya",
    type: "State",
  },
  {
    name: "Mizoram",
    type: "State",
  },
  {
    name: "Nagaland",
    type: "State",
  },
  {
    name: "Odisha",
    type: "State",
  },
  {
    name: "Punjab",
    type: "State",
  },
  {
    name: "Rajasthan",
    type: "State",
  },
  {
    name: "Sikkim",
    type: "State",
  },
  {
    name: "Tamil Nadu",
    type: "State",
  },
  {
    name: "Telangana",
    type: "State",
  },
  {
    name: "Tripura",
    type: "State",
  },
  {
    name: "Uttar Pradesh",
    type: "State",
  },
  {
    name: "Uttarakhand",
    type: "State",
  },
  {
    name: "West Bengal",
    type: "State",
  },
  {
    name:
      "Andaman and Nicobar Islands",
    type: "Union Territory",
  },
  {
    name: "Chandigarh",
    type: "Union Territory",
  },
  {
    name:
      "Dadra and Nagar Haveli and Daman and Diu",
    type: "Union Territory",
  },
  {
    name: "Delhi",
    type: "Union Territory",
  },
  {
    name: "Jammu and Kashmir",
    type: "Union Territory",
  },
  {
    name: "Ladakh",
    type: "Union Territory",
  },
  {
    name: "Lakshadweep",
    type: "Union Territory",
  },
  {
    name: "Puducherry",
    type: "Union Territory",
  },
];

function InteractiveMap() {
  const navigate = useNavigate();

  const [
    searchText,
    setSearchText,
  ] = useState("");

  const [
    searchResults,
    setSearchResults,
  ] = useState([]);

  const [
    searchFocused,
    setSearchFocused,
  ] = useState(false);

  const [
    searchLoading,
    setSearchLoading,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  const [
    selectedLocation,
    setSelectedLocation,
  ] = useState(null);

  const [
    touristPlaces,
    setTouristPlaces,
  ] = useState([]);

  const [
    selectedTouristPlace,
    setSelectedTouristPlace,
  ] = useState(null);

  const [
    transportPlaces,
    setTransportPlaces,
  ] = useState([]);

  const [
    selectedTransport,
    setSelectedTransport,
  ] = useState(null);

  const [
    hotelPlaces,
    setHotelPlaces,
  ] = useState([]);

  const [
    selectedHotel,
    setSelectedHotel,
  ] = useState(null);

  const [
    foodPlaces,
    setFoodPlaces,
  ] = useState([]);

  const [
    selectedFood,
    setSelectedFood,
  ] = useState(null);

  const [
    activeCategory,
    setActiveCategory,
  ] = useState("tourist");

  const [
    radius,
    setRadius,
  ] = useState(10);

  const [
    placesLoading,
    setPlacesLoading,
  ] = useState(false);

  const [
    transportLoading,
    setTransportLoading,
  ] = useState(false);

  const [
    hotelsLoading,
    setHotelsLoading,
  ] = useState(false);

  const [
    foodLoading,
    setFoodLoading,
  ] = useState(false);

  const [
    routeData,
    setRouteData,
  ] = useState(null);

  const [
    routeLoading,
    setRouteLoading,
  ] = useState(false);

  const [
    routeError,
    setRouteError,
  ] = useState("");

  const routeMode = "driving";

  const administrativeSuggestions =
    useMemo(() => {
      const query =
        searchText
          .trim()
          .toLowerCase();

      if (!query) {
        return INDIA_ADMINISTRATIVE_UNITS.slice(
          0,
          8
        );
      }

      return INDIA_ADMINISTRATIVE_UNITS
        .filter((item) =>
          item.name
            .toLowerCase()
            .includes(query)
        )
        .slice(0, 8);
    }, [searchText]);

  const selectedLocationIsAdministrative =
    useMemo(() => {
      if (!selectedLocation) {
        return false;
      }

      const type =
        String(
          selectedLocation.type || ""
        ).toLowerCase();

      return [
        "administrative",
        "state",
        "boundary",
      ].includes(type);
    }, [selectedLocation]);

  const locationDetails =
    useMemo(() => {
      if (!selectedLocation) {
        return {
          city: "",
          district: "",
          state: "",
          country: "",
          postcode: "",
        };
      }

      const address =
        selectedLocation.address ||
        {};

      return {
        city:
          address.city ||
          address.town ||
          address.village ||
          address.municipality ||
          address.city_district ||
          "",

        district:
          address.state_district ||
          address.district ||
          "",

        state:
          address.state ||
          "",

        country:
          address.country ||
          "India",

        postcode:
          address.postcode ||
          "",
      };
    }, [selectedLocation]);

  const isAdministrativeLocation = (
    location
  ) => {
    if (!location) {
      return false;
    }

    const type =
      String(
        location.type || ""
      ).toLowerCase();

    return [
      "administrative",
      "state",
      "boundary",
    ].includes(type);
  };

  const getCoordinates = (
    location
  ) => {
    const lat = Number(
      location?.lat
    );

    const lon = Number(
      location?.lon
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

  const loadNearbyPlaces =
    async (
      location,
      selectedRadius
    ) => {
      if (
        !location ||
        isAdministrativeLocation(location)
      ) {
        setTouristPlaces([]);
        setSelectedTouristPlace(null);
        return;
      }

      const coordinates =
        getCoordinates(location);

      if (!coordinates) {
        return;
      }

      try {
        setPlacesLoading(true);
        setError("");

        const response =
          await fetch(
            `${API_BASE_URL}/nearby-places?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Tourist places failed."
          );
        }

        setTouristPlaces(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        console.error(
          "Tourist places error:",
          error
        );

        setTouristPlaces([]);

        setError(
          error?.message ||
            "Nearby tourist places could not be loaded. Please try again."
        );
      } finally {
        setPlacesLoading(false);
      }
    };

  const loadNearbyTransport =
    async (
      location,
      selectedRadius
    ) => {
      if (
        !location ||
        isAdministrativeLocation(location)
      ) {
        setTransportPlaces([]);
        setSelectedTransport(null);
        return;
      }

      const coordinates =
        getCoordinates(location);

      if (!coordinates) {
        return;
      }

      try {
        setTransportLoading(true);
        setError("");

        const response =
          await fetch(
            `${API_BASE_URL}/nearby-transport?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Transport failed."
          );
        }

        setTransportPlaces(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        console.error(
          "Transport error:",
          error
        );

        setTransportPlaces([]);

        setError(
          error?.message ||
            "Nearby transport could not be loaded. Please try again."
        );
      } finally {
        setTransportLoading(false);
      }
    };

  const loadNearbyHotels =
    async (
      location,
      selectedRadius
    ) => {
      if (
        !location ||
        isAdministrativeLocation(location)
      ) {
        setHotelPlaces([]);
        setSelectedHotel(null);
        return;
      }

      const coordinates =
        getCoordinates(location);

      if (!coordinates) {
        return;
      }

      try {
        setHotelsLoading(true);
        setError("");

        const response =
          await fetch(
            `${API_BASE_URL}/nearby-hotels?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Hotels failed."
          );
        }

        setHotelPlaces(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        console.error(
          "Hotels error:",
          error
        );

        setHotelPlaces([]);

        setError(
          error?.message ||
            "Nearby hotels could not be loaded. Please try again."
        );
      } finally {
        setHotelsLoading(false);
      }
    };

  const loadNearbyFood =
    async (
      location,
      selectedRadius
    ) => {
      if (
        !location ||
        isAdministrativeLocation(location)
      ) {
        setFoodPlaces([]);
        setSelectedFood(null);
        return;
      }

      const coordinates =
        getCoordinates(location);

      if (!coordinates) {
        return;
      }

      try {
        setFoodLoading(true);
        setError("");

        const response =
          await fetch(
            `${API_BASE_URL}/nearby-food?lat=${coordinates.lat}&lon=${coordinates.lon}&radius=${selectedRadius}`
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Food failed."
          );
        }

        setFoodPlaces(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        console.error(
          "Food error:",
          error
        );

        setFoodPlaces([]);

        setError(
          error?.message ||
            "Nearby food locations could not be loaded. Please try again."
        );
      } finally {
        setFoodLoading(false);
      }
    };

  const loadActiveCategory =
    async (
      category,
      location = selectedLocation,
      selectedRadius = radius
    ) => {
      if (!location) {
        return;
      }

      if (
        isAdministrativeLocation(location)
      ) {
        return;
      }

      if (category === "tourist") {
        await loadNearbyPlaces(
          location,
          selectedRadius
        );
        return;
      }

      if (
        category === "railway" ||
        category === "bus" ||
        category === "airport"
      ) {
        await loadNearbyTransport(
          location,
          selectedRadius
        );
        return;
      }

      if (category === "hotel") {
        await loadNearbyHotels(
          location,
          selectedRadius
        );
        return;
      }

      if (category === "food") {
        await loadNearbyFood(
          location,
          selectedRadius
        );
      }
    };

  const loadRoute =
    async (destination) => {
      if (
        !selectedLocation ||
        !destination
      ) {
        return;
      }

      const fromLat =
        Number(
          selectedLocation.lat
        );

      const fromLon =
        Number(
          selectedLocation.lon
        );

      const toLat =
        Number(
          destination.lat
        );

      const toLon =
        Number(
          destination.lon
        );

      if (
        !Number.isFinite(fromLat) ||
        !Number.isFinite(fromLon) ||
        !Number.isFinite(toLat) ||
        !Number.isFinite(toLon)
      ) {
        setRouteData(null);
        setRouteError(
          "Valid coordinates are required to calculate the route."
        );
        return;
      }

      if (
        fromLat === toLat &&
        fromLon === toLon
      ) {
        setRouteData(null);
        setRouteError(
          "Starting location and destination cannot be the same."
        );
        return;
      }

      try {
        setRouteLoading(true);
        setRouteError("");
        setRouteData(null);

        const params =
          new URLSearchParams({
            fromLat: String(
              fromLat
            ),
            fromLon: String(
              fromLon
            ),
            toLat: String(
              toLat
            ),
            toLon: String(
              toLon
            ),
            mode: routeMode,
          });

        const response =
          await fetch(
            `${API_BASE_URL}/route?${params.toString()}`
          );

        const data =
          await response.json();

        if (
          !response.ok ||
          !data?.success
        ) {
          throw new Error(
            data?.message ||
              "Route calculation failed."
          );
        }

        setRouteData(data);
      } catch (error) {
        console.error(
          "Route error:",
          error
        );

        setRouteData(null);

        setRouteError(
          error.message ||
            "Unable to calculate route."
        );
      } finally {
        setRouteLoading(false);
      }
    };

  const renderRouteSection =
    (destination) => (
      <div
        className="route-section"
        style={{
          marginTop: "18px",
        }}
      >
        <button
          type="button"
          className="back-to-location-button"
          onClick={() =>
            loadRoute(destination)
          }
          disabled={routeLoading}
        >
          {routeLoading
            ? "Calculating Route..."
            : routeData
            ? "Recalculate Route"
            : "Get Route"}
        </button>

        {routeError && (
          <div
            className="map-error"
            style={{
              marginTop: "10px",
            }}
          >
            {routeError}
          </div>
        )}

        {routeData && (
          <div
            className="route-summary"
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: "10px",
              marginTop: "12px",
            }}
          >
            <div className="place-detail-box">
              <span>MODE</span>
              <strong>
                {routeData.mode ||
                  routeMode}
              </strong>
            </div>

            <div className="place-detail-box">
              <span>DISTANCE</span>
              <strong>
                {routeData.distanceKm} km
              </strong>
            </div>

            <div
              className="place-detail-box full-width"
              style={{
                gridColumn:
                  "1 / -1",
              }}
            >
              <span>
                ESTIMATED TIME
              </span>

              <strong>
                {
                  routeData.durationMinutes
                }{" "}
                minutes
              </strong>
            </div>
          </div>
        )}
      </div>
    );

  const resetSelectedDetails =
    () => {
      setSelectedTouristPlace(
        null
      );

      setSelectedTransport(
        null
      );

      setSelectedHotel(null);
      setSelectedFood(null);

      setRouteData(null);
      setRouteError("");
    };

  const resetNearbyData =
    () => {
      setTouristPlaces([]);
      setTransportPlaces([]);
      setHotelPlaces([]);
      setFoodPlaces([]);

      setSelectedTouristPlace(
        null
      );

      setSelectedTransport(
        null
      );

      setSelectedHotel(null);
      setSelectedFood(null);
    };

  const searchLocation =
    async (query) => {
      try {
        setSearchLoading(true);
        setError("");
        setSearchResults([]);
        setSearchFocused(false);

        resetNearbyData();

        setRouteData(null);
        setRouteError("");

        const response =
          await fetch(
            `${API_BASE_URL}/search?q=${encodeURIComponent(
              query
            )}`
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Search failed."
          );
        }

        if (
          !Array.isArray(data) ||
          data.length === 0
        ) {
          setSelectedLocation(
            null
          );

          setError(
            "No Indian location found."
          );

          return;
        }

        const uniqueResults =
          data.filter(
            (
              item,
              index,
              array
            ) =>
              index ===
              array.findIndex(
                (other) =>
                  other.display_name ===
                    item.display_name &&
                  other.lat ===
                    item.lat &&
                  other.lon ===
                    item.lon
              )
          );

        const firstResult =
          uniqueResults[0];

        setSelectedLocation(
          firstResult
        );

        setSearchResults([]);
        setSearchFocused(false);

        setActiveCategory(
          "tourist"
        );

        await loadNearbyPlaces(
          firstResult,
          radius
        );
      } catch (error) {
        console.error(
          "Location search error:",
          error
        );

        setSelectedLocation(
          null
        );

        setSearchResults([]);
        resetNearbyData();

        setError(
          "Location search failed. Please check the backend server."
        );
      } finally {
        setSearchLoading(false);
      }
    };

  const handleSearch =
    async (event) => {
      event.preventDefault();

      const query =
        searchText.trim();

      if (!query) {
        setError(
          "Please enter a location."
        );
        return;
      }

      await searchLocation(
        query
      );
    };

  const handleAdminSuggestion =
    async (item) => {
      setSearchText(
        item.name
      );

      setSearchFocused(false);
      setSearchResults([]);
      setError("");

      await searchLocation(
        `${item.name}, India`
      );
    };

  const handleResultClick =
    async (location) => {
      setSelectedLocation(
        location
      );

      setSearchResults([]);
      setSearchFocused(false);
      setError("");

      resetNearbyData();

      setRouteData(null);
      setRouteError("");

      setActiveCategory(
        "tourist"
      );

      setSearchText(
        location.name ||
          location.display_name
            ?.split(",")[0] ||
          ""
      );

      await loadNearbyPlaces(
        location,
        radius
      );
    };

  const handleRadiusChange =
    async (newRadius) => {
      setRadius(newRadius);

      setRouteData(null);
      setRouteError("");
      setError("");

      if (!selectedLocation) {
        return;
      }

      await loadActiveCategory(
        activeCategory,
        selectedLocation,
        newRadius
      );
    };

  const handleCategoryChange =
    async (category) => {
      setActiveCategory(
        category
      );

      resetSelectedDetails();

      setError("");

      if (!selectedLocation) {
        return;
      }

      if (
        isAdministrativeLocation(
          selectedLocation
        )
      ) {
        return;
      }

      if (
        category === "tourist" &&
        touristPlaces.length > 0
      ) {
        return;
      }

      if (
        [
          "railway",
          "bus",
          "airport",
        ].includes(category) &&
        transportPlaces.length > 0
      ) {
        return;
      }

      if (
        category === "hotel" &&
        hotelPlaces.length > 0
      ) {
        return;
      }

      if (
        category === "food" &&
        foodPlaces.length > 0
      ) {
        return;
      }

      await loadActiveCategory(
        category
      );
    };

  const handleTouristSelect =
    (place) => {
      setSelectedTouristPlace(
        place
      );

      setSelectedTransport(
        null
      );

      setSelectedHotel(null);
      setSelectedFood(null);

      setActiveCategory(
        "tourist"
      );

      setRouteData(null);
      setRouteError("");
      setError("");
    };

  const handleHotelSelect =
    (hotel) => {
      setSelectedHotel(hotel);
      setSelectedTouristPlace(
        null
      );
      setSelectedTransport(
        null
      );
      setSelectedFood(null);

      setActiveCategory("hotel");

      setRouteData(null);
      setRouteError("");
      setError("");
    };

  const handleFoodSelect =
    (food) => {
      setSelectedFood(food);
      setSelectedTouristPlace(
        null
      );
      setSelectedTransport(
        null
      );
      setSelectedHotel(null);

      setActiveCategory("food");

      setRouteData(null);
      setRouteError("");
      setError("");
    };

  const handleTransportSelect =
    (transport) => {
      setSelectedTransport(
        transport
      );

      setSelectedTouristPlace(
        null
      );

      setSelectedHotel(null);
      setSelectedFood(null);

      if (
        transport.shortType ===
        "railway"
      ) {
        setActiveCategory(
          "railway"
        );
      }

      if (
        transport.shortType ===
        "bus"
      ) {
        setActiveCategory(
          "bus"
        );
      }

      if (
        transport.shortType ===
        "airport"
      ) {
        setActiveCategory(
          "airport"
        );
      }

      setRouteData(null);
      setRouteError("");
      setError("");
    };

  const handleClear = () => {
    setSearchText("");
    setSearchResults([]);
    setSelectedLocation(null);

    resetNearbyData();

    setRouteData(null);
    setRouteError("");

    setSearchFocused(false);
    setError("");

    setActiveCategory(
      "tourist"
    );
  };

  const filteredTransport =
    useMemo(() => {
      if (
        activeCategory ===
        "railway"
      ) {
        return transportPlaces.filter(
          (item) =>
            item.shortType ===
            "railway"
        );
      }

      if (
        activeCategory ===
        "bus"
      ) {
        return transportPlaces.filter(
          (item) =>
            item.shortType ===
            "bus"
        );
      }

      if (
        activeCategory ===
        "airport"
      ) {
        return transportPlaces.filter(
          (item) =>
            item.shortType ===
            "airport"
        );
      }

      return transportPlaces;
    }, [
      activeCategory,
      transportPlaces,
    ]);

  const activeList =
    useMemo(() => {
      if (
        activeCategory ===
        "tourist"
      ) {
        return touristPlaces;
      }

      if (
        activeCategory ===
          "railway" ||
        activeCategory ===
          "bus" ||
        activeCategory ===
          "airport"
      ) {
        return filteredTransport;
      }

      if (
        activeCategory ===
        "hotel"
      ) {
        return hotelPlaces;
      }

      if (
        activeCategory ===
        "food"
      ) {
        return foodPlaces;
      }

      return [];
    }, [
      activeCategory,
      touristPlaces,
      filteredTransport,
      hotelPlaces,
      foodPlaces,
    ]);

  const railwayCount =
    transportPlaces.filter(
      (item) =>
        item.shortType ===
        "railway"
    ).length;

  const busCount =
    transportPlaces.filter(
      (item) =>
        item.shortType ===
        "bus"
    ).length;

  const airportCount =
    transportPlaces.filter(
      (item) =>
        item.shortType ===
        "airport"
    ).length;

  const getTransportIcon =
    (shortType) => {
      if (
        shortType ===
        "railway"
      ) {
        return railwayIcon;
      }

      if (
        shortType ===
        "bus"
      ) {
        return busIcon;
      }

      return airportIcon;
    };

  const getCategoryTitle =
    () => {
      if (
        activeCategory ===
        "tourist"
      ) {
        return "Tourist Places";
      }

      if (
        activeCategory ===
        "railway"
      ) {
        return "Railway Stations";
      }

      if (
        activeCategory ===
        "bus"
      ) {
        return "Bus Locations";
      }

      if (
        activeCategory ===
        "airport"
      ) {
        return "Airports";
      }

      if (
        activeCategory ===
        "hotel"
      ) {
        return "Hotels";
      }

      return "Food & Restaurants";
    };

  const activeCategoryLoading =
    activeCategory ===
      "tourist"
      ? placesLoading
      : [
          "railway",
          "bus",
          "airport",
        ].includes(
          activeCategory
        )
      ? transportLoading
      : activeCategory ===
        "hotel"
      ? hotelsLoading
      : foodLoading;

  return (
    <div className="interactive-map-page">
      <header className="interactive-map-header">
        <button
          type="button"
          className="map-back-button"
          onClick={() =>
            navigate("/")
          }
        >
          <span className="back-arrow">
            ←
          </span>

          <span>
            Back
          </span>
        </button>

        <div className="map-heading">
          <span className="map-eyebrow">
            EXPLORE INDIA
          </span>

          <h1>
            Interactive Map
          </h1>

          <p>
            Search a location and explore nearby places, transport, hotels and food.
          </p>
        </div>
      </header>

      <section className="map-search-section">
        <form
          className="map-search-form"
          onSubmit={
            handleSearch
          }
        >
          <div className="search-input-wrapper">
            <span className="search-symbol">
              Search
            </span>

            <input
              type="text"
              value={searchText}
              onChange={(event) =>
                setSearchText(
                  event.target.value
                )
              }
              onFocus={() =>
                setSearchFocused(
                  true
                )
              }
              placeholder="Search city, state, UT, landmark or place"
              autoComplete="off"
            />

            {searchText && (
              <button
                type="button"
                className="clear-search-button"
                onClick={
                  handleClear
                }
              >
                Clear
              </button>
            )}
          </div>

          <button
            type="submit"
            className="map-search-button"
            disabled={
              searchLoading
            }
          >
            {searchLoading
              ? "Searching..."
              : "Search"}
          </button>
        </form>

        {searchFocused &&
          searchResults.length ===
            0 &&
          administrativeSuggestions.length >
            0 && (
            <div className="suggestion-dropdown">
              <div className="suggestion-header">
                <div>
                  <span>
                    QUICK SEARCH
                  </span>

                  <strong>
                    States & Union Territories
                  </strong>
                </div>

                <small>
                  36 locations
                </small>
              </div>

              <div className="suggestion-grid">
                {administrativeSuggestions.map(
                  (item) => (
                    <button
                      type="button"
                      key={
                        item.name
                      }
                      className="admin-suggestion"
                      onMouseDown={(
                        event
                      ) =>
                        event.preventDefault()
                      }
                      onClick={() =>
                        handleAdminSuggestion(
                          item
                        )
                      }
                    >
                      <span className="suggestion-name">
                        {item.name}
                      </span>

                      <span
                        className={
                          item.type ===
                          "State"
                            ? "suggestion-type state-type"
                            : "suggestion-type ut-type"
                        }
                      >
                        {item.type ===
                        "State"
                          ? "STATE"
                          : "UT"}
                      </span>
                    </button>
                  )
                )}
              </div>

              {!searchText && (
                <div className="suggestion-footer">
                  Start typing to filter states and union territories.
                </div>
              )}
            </div>
          )}

        {searchResults.length >
          0 && (
          <div className="search-results-dropdown">
            <div className="search-results-heading">
              <span>
                LOCATION RESULTS
              </span>

              <small>
                {searchResults.length} found
              </small>
            </div>

            {searchResults.map(
              (
                location,
                index
              ) => (
                <button
                  type="button"
                  key={`${location.place_id}-${index}`}
                  className="map-result-item"
                  onClick={() =>
                    handleResultClick(
                      location
                    )
                  }
                >
                  <div className="result-main">
                    <strong>
                      {location.name ||
                        location.display_name
                          ?.split(",")[0] ||
                        "Location"}
                    </strong>

                    <span>
                      {location.type ||
                        "place"}
                    </span>
                  </div>

                  <div className="result-address">
                    {
                      location.display_name
                    }
                  </div>
                </button>
              )
            )}
          </div>
        )}

        {error && (
          <div className="map-error">
            {error}
          </div>
        )}
      </section>

      <section className="map-category-bar">
        <div className="category-heading">
          <span>
            EXPLORE NEARBY
          </span>

          <small>
            {selectedLocation
              ? selectedLocation.name
              : "Select a location"}
          </small>
        </div>

        <div className="map-categories">
          <button
            type="button"
            className={
              activeCategory ===
              "tourist"
                ? "category-button active"
                : "category-button"
            }
            onClick={() =>
              handleCategoryChange(
                "tourist"
              )
            }
          >
            <span>
              Tourist Places
            </span>

            <strong>
              {touristPlaces.length}
            </strong>
          </button>

          <button
            type="button"
            className={
              activeCategory ===
              "railway"
                ? "category-button active"
                : "category-button"
            }
            onClick={() =>
              handleCategoryChange(
                "railway"
              )
            }
          >
            <span>
              Railway
            </span>

            <strong>
              {railwayCount}
            </strong>
          </button>

          <button
            type="button"
            className={
              activeCategory ===
              "bus"
                ? "category-button active"
                : "category-button"
            }
            onClick={() =>
              handleCategoryChange(
                "bus"
              )
            }
          >
            <span>
              Bus
            </span>

            <strong>
              {busCount}
            </strong>
          </button>

          <button
            type="button"
            className={
              activeCategory ===
              "airport"
                ? "category-button active"
                : "category-button"
            }
            onClick={() =>
              handleCategoryChange(
                "airport"
              )
            }
          >
            <span>
              Airport
            </span>

            <strong>
              {airportCount}
            </strong>
          </button>

          <button
            type="button"
            className={
              activeCategory ===
              "hotel"
                ? "category-button active"
                : "category-button"
            }
            onClick={() =>
              handleCategoryChange(
                "hotel"
              )
            }
          >
            <span>
              Hotels
            </span>

            <strong>
              {hotelPlaces.length}
            </strong>
          </button>

          <button
            type="button"
            className={
              activeCategory ===
              "food"
                ? "category-button active"
                : "category-button"
            }
            onClick={() =>
              handleCategoryChange(
                "food"
              )
            }
          >
            <span>
              Food
            </span>

            <strong>
              {foodPlaces.length}
            </strong>
          </button>
        </div>
      </section>

      <main className="map-content-layout">
        <section className="map-panel">
          <div className="map-panel-header">
            <div>
              <span>
                INDIA LOCATION MAP
              </span>

              <h2>
                {selectedLocation
                  ? selectedLocation.name ||
                    "Selected Location"
                  : "India Explorer"}
              </h2>
            </div>

            <div className="map-status">
              {activeCategory ===
              "tourist"
                ? "Tourist Places"
                : activeCategory ===
                  "railway"
                ? "Railway"
                : activeCategory ===
                  "bus"
                ? "Bus"
                : activeCategory ===
                  "airport"
                ? "Airport"
                : activeCategory ===
                  "hotel"
                ? "Hotels"
                : "Food"}
            </div>
          </div>

          <div className="map-view-wrapper">
            <MapContainer
              center={
                INDIA_CENTER
              }
              zoom={5}
              minZoom={4}
              maxZoom={18}
              maxBounds={
                INDIA_BOUNDS
              }
              maxBoundsViscosity={1}
              scrollWheelZoom={true}
              className="interactive-leaflet-map"
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <LocationMapMover
                location={
                  selectedLocation
                }
              />

              <FeatureMover
                feature={
                  selectedTouristPlace ||
                  selectedTransport ||
                  selectedHotel ||
                  selectedFood
                }
              />

              <RouteMapMover
                routeData={
                  routeData
                }
              />

              {routeData?.geometry
                ?.coordinates && (
                <Polyline
                  positions={routeData.geometry.coordinates
                    .map(
                      ([
                        lon,
                        lat,
                      ]) => [
                        Number(
                          lat
                        ),
                        Number(
                          lon
                        ),
                      ]
                    )
                    .filter(
                      ([
                        lat,
                        lon,
                      ]) =>
                        Number.isFinite(
                          lat
                        ) &&
                        Number.isFinite(
                          lon
                        )
                    )}
                  pathOptions={{
                    color:
                      "#2563eb",
                    weight: 5,
                    opacity: 0.85,
                    lineCap:
                      "round",
                    lineJoin:
                      "round",
                  }}
                />
              )}

              {selectedLocation && (
                <Marker
                  position={[
                    Number(
                      selectedLocation.lat
                    ),
                    Number(
                      selectedLocation.lon
                    ),
                  ]}
                  icon={
                    mainLocationIcon
                  }
                >
                  <Popup>
                    <div className="location-popup">
                      <div className="popup-line"></div>

                      <strong>
                        {
                          selectedLocation.name ||
                          "Selected Location"
                        }
                      </strong>

                      <p>
                        {
                          selectedLocation.display_name
                        }
                      </p>
                    </div>
                  </Popup>
                </Marker>
              )}

              {activeCategory ===
                "tourist" &&
                touristPlaces.map(
                  (place) => (
                    <Marker
                      key={
                        place.id
                      }
                      position={[
                        Number(
                          place.lat
                        ),
                        Number(
                          place.lon
                        ),
                      ]}
                      icon={
                        touristPlaceIcon
                      }
                      eventHandlers={{
                        click: () =>
                          handleTouristSelect(
                            place
                          ),
                      }}
                    >
                      <Popup>
                        <div className="tourist-popup">
                          <div className="popup-line"></div>

                          <strong>
                            {
                              place.name
                            }
                          </strong>

                          <span>
                            {
                              place.category
                            }
                          </span>

                          <p>
                            {
                              place.distanceKm
                            }{" "}
                            km away
                          </p>
                        </div>
                      </Popup>
                    </Marker>
                  )
                )}

              {(activeCategory ===
                "railway" ||
                activeCategory ===
                  "bus" ||
                activeCategory ===
                  "airport") &&
                filteredTransport.map(
                  (item) => (
                    <Marker
                      key={
                        item.id
                      }
                      position={[
                        Number(
                          item.lat
                        ),
                        Number(
                          item.lon
                        ),
                      ]}
                      icon={getTransportIcon(
                        item.shortType
                      )}
                      eventHandlers={{
                        click: () =>
                          handleTransportSelect(
                            item
                          ),
                      }}
                    >
                      <Popup>
                        <div className="transport-popup">
                          <div className="popup-line"></div>

                          <strong>
                            {
                              item.name
                            }
                          </strong>

                          <span>
                            {
                              item.category
                            }
                          </span>

                          <p>
                            {
                              item.distanceKm
                            }{" "}
                            km away
                          </p>
                        </div>
                      </Popup>
                    </Marker>
                  )
                )}

              {activeCategory ===
                "hotel" &&
                hotelPlaces.map(
                  (item) => (
                    <Marker
                      key={
                        item.id
                      }
                      position={[
                        Number(
                          item.lat
                        ),
                        Number(
                          item.lon
                        ),
                      ]}
                      icon={
                        hotelIcon
                      }
                      eventHandlers={{
                        click: () =>
                          handleHotelSelect(
                            item
                          ),
                      }}
                    >
                      <Popup>
                        <div className="transport-popup">
                          <div className="popup-line"></div>

                          <strong>
                            {
                              item.name
                            }
                          </strong>

                          <span>
                            {
                              item.type ||
                              "Hotel"
                            }
                          </span>

                          <p>
                            {
                              item.distanceKm
                            }{" "}
                            km away
                          </p>
                        </div>
                      </Popup>
                    </Marker>
                  )
                )}

              {activeCategory ===
                "food" &&
                foodPlaces.map(
                  (item) => (
                    <Marker
                      key={
                        item.id
                      }
                      position={[
                        Number(
                          item.lat
                        ),
                        Number(
                          item.lon
                        ),
                      ]}
                      icon={
                        foodIcon
                      }
                      eventHandlers={{
                        click: () =>
                          handleFoodSelect(
                            item
                          ),
                      }}
                    >
                      <Popup>
                        <div className="transport-popup">
                          <div className="popup-line"></div>

                          <strong>
                            {
                              item.name
                            }
                          </strong>

                          <span>
                            {
                              item.type ||
                              "Food"
                            }
                          </span>

                          <p>
                            {
                              item.distanceKm
                            }{" "}
                            km away
                          </p>
                        </div>
                      </Popup>
                    </Marker>
                  )
                )}
            </MapContainer>

            {!selectedLocation && (
              <div className="map-empty-message">
                <div className="map-empty-inner">
                  <div className="empty-map-line"></div>

                  <h3>
                    Search an Indian location
                  </h3>

                  <p>
                    Search a city or place to
                    explore nearby information.
                  </p>
                </div>
              </div>
            )}

            {activeCategoryLoading && (
              <div className="places-loading-overlay">
                <div className="loading-spinner"></div>

                <span>
                  Loading nearby information...
                </span>
              </div>
            )}
          </div>
        </section>

        <aside className="location-panel">
          {selectedTouristPlace && (
            <>
              <div className="place-detail-header">
                <span>
                  TOURIST PLACE
                </span>

                <h2>
                  {
                    selectedTouristPlace.name
                  }
                </h2>

                <p>
                  {
                    selectedTouristPlace.category
                  }
                </p>
              </div>

              <div className="place-detail-content">
                <div className="place-detail-box">
                  <span>
                    DISTANCE
                  </span>

                  <strong>
                    {
                      selectedTouristPlace.distanceKm
                    }{" "}
                    km
                  </strong>
                </div>

                <div className="place-detail-box">
                  <span>
                    CATEGORY
                  </span>

                  <strong>
                    {
                      selectedTouristPlace.category
                    }
                  </strong>
                </div>

                {selectedTouristPlace.address && (
                  <div className="place-detail-box full-width">
                    <span>
                      ADDRESS
                    </span>

                    <strong>
                      {
                        selectedTouristPlace.address
                      }
                    </strong>
                  </div>
                )}

                {selectedTouristPlace.openingHours && (
                  <div className="place-detail-box full-width">
                    <span>
                      OPENING HOURS
                    </span>

                    <strong>
                      {
                        selectedTouristPlace.openingHours
                      }
                    </strong>
                  </div>
                )}

                {renderRouteSection(
                  selectedTouristPlace
                )}

                <button
                  type="button"
                  className="back-to-location-button"
                  onClick={() => {
                    setSelectedTouristPlace(
                      null
                    );

                    setRouteData(
                      null
                    );

                    setRouteError(
                      ""
                    );
                  }}
                >
                  Back to tourist places
                </button>
              </div>
            </>
          )}

          {selectedHotel && (
            <>
              <div className="place-detail-header transport-detail-header">
                <span>
                  HOTEL / STAY
                </span>

                <h2>
                  {
                    selectedHotel.name
                  }
                </h2>

                <p>
                  Nearby accommodation
                </p>
              </div>

              <div className="place-detail-content">
                <div className="place-detail-box">
                  <span>
                    DISTANCE
                  </span>

                  <strong>
                    {
                      selectedHotel.distanceKm
                    }{" "}
                    km
                  </strong>
                </div>

                <div className="place-detail-box">
                  <span>
                    TYPE
                  </span>

                  <strong>
                    {
                      selectedHotel.type ||
                      "Hotel"
                    }
                  </strong>
                </div>

                {selectedHotel.stars && (
                  <div className="place-detail-box">
                    <span>
                      STARS
                    </span>

                    <strong>
                      {
                        selectedHotel.stars
                      }
                    </strong>
                  </div>
                )}

                {selectedHotel.operator && (
                  <div className="place-detail-box full-width">
                    <span>
                      OPERATOR
                    </span>

                    <strong>
                      {
                        selectedHotel.operator
                      }
                    </strong>
                  </div>
                )}

                {selectedHotel.phone && (
                  <div className="place-detail-box full-width">
                    <span>
                      PHONE
                    </span>

                    <strong>
                      {
                        selectedHotel.phone
                      }
                    </strong>
                  </div>
                )}

                {selectedHotel.address && (
                  <div className="place-detail-box full-width">
                    <span>
                      ADDRESS
                    </span>

                    <strong>
                      {
                        selectedHotel.address
                      }
                    </strong>
                  </div>
                )}

                {selectedHotel.website && (
                  <a
                    href={
                      selectedHotel.website
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="back-to-location-button"
                    style={{
                      display:
                        "block",
                      textAlign:
                        "center",
                      textDecoration:
                        "none",
                    }}
                  >
                    Official Website
                  </a>
                )}

                {renderRouteSection(
                  selectedHotel
                )}

                <button
                  type="button"
                  className="back-to-location-button"
                  onClick={() => {
                    setSelectedHotel(
                      null
                    );

                    setRouteData(
                      null
                    );

                    setRouteError(
                      ""
                    );
                  }}
                >
                  Back to hotel list
                </button>
              </div>
            </>
          )}

          {selectedFood && (
            <>
              <div className="place-detail-header transport-detail-header">
                <span>
                  FOOD & RESTAURANTS
                </span>

                <h2>
                  {
                    selectedFood.name
                  }
                </h2>

                <p>
                  Nearby food location
                </p>
              </div>

              <div className="place-detail-content">
                <div className="place-detail-box">
                  <span>
                    DISTANCE
                  </span>

                  <strong>
                    {
                      selectedFood.distanceKm
                    }{" "}
                    km
                  </strong>
                </div>

                <div className="place-detail-box">
                  <span>
                    TYPE
                  </span>

                  <strong>
                    {
                      selectedFood.type ||
                      "Food"
                    }
                  </strong>
                </div>

                {selectedFood.cuisine && (
                  <div className="place-detail-box full-width">
                    <span>
                      CUISINE
                    </span>

                    <strong>
                      {
                        selectedFood.cuisine
                      }
                    </strong>
                  </div>
                )}

                {selectedFood.openingHours && (
                  <div className="place-detail-box full-width">
                    <span>
                      OPENING HOURS
                    </span>

                    <strong>
                      {
                        selectedFood.openingHours
                      }
                    </strong>
                  </div>
                )}

                {selectedFood.phone && (
                  <div className="place-detail-box full-width">
                    <span>
                      PHONE
                    </span>

                    <strong>
                      {
                        selectedFood.phone
                      }
                    </strong>
                  </div>
                )}

                {selectedFood.takeaway && (
                  <div className="place-detail-box">
                    <span>
                      TAKEAWAY
                    </span>

                    <strong>
                      {
                        selectedFood.takeaway
                      }
                    </strong>
                  </div>
                )}

                {selectedFood.delivery && (
                  <div className="place-detail-box">
                    <span>
                      DELIVERY
                    </span>

                    <strong>
                      {
                        selectedFood.delivery
                      }
                    </strong>
                  </div>
                )}

                {selectedFood.website && (
                  <a
                    href={
                      selectedFood.website
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="back-to-location-button"
                    style={{
                      display:
                        "block",
                      textAlign:
                        "center",
                      textDecoration:
                        "none",
                    }}
                  >
                    Official Website
                  </a>
                )}

                {renderRouteSection(
                  selectedFood
                )}

                <button
                  type="button"
                  className="back-to-location-button"
                  onClick={() => {
                    setSelectedFood(
                      null
                    );

                    setRouteData(
                      null
                    );

                    setRouteError(
                      ""
                    );
                  }}
                >
                  Back to food list
                </button>
              </div>
            </>
          )}

          {selectedTransport && (
            <>
              <div className="place-detail-header transport-detail-header">
                <span>
                  {
                    selectedTransport.category
                  }
                </span>

                <h2>
                  {
                    selectedTransport.name
                  }
                </h2>

                <p>
                  Nearby transport location
                </p>
              </div>

              <div className="place-detail-content">
                <div className="place-detail-box">
                  <span>
                    DISTANCE
                  </span>

                  <strong>
                    {
                      selectedTransport.distanceKm
                    }{" "}
                    km
                  </strong>
                </div>

                <div className="place-detail-box">
                  <span>
                    TYPE
                  </span>

                  <strong>
                    {
                      selectedTransport.category
                    }
                  </strong>
                </div>

                {selectedTransport.operator && (
                  <div className="place-detail-box full-width">
                    <span>
                      OPERATOR
                    </span>

                    <strong>
                      {
                        selectedTransport.operator
                      }
                    </strong>
                  </div>
                )}

                {selectedTransport.network && (
                  <div className="place-detail-box full-width">
                    <span>
                      NETWORK
                    </span>

                    <strong>
                      {
                        selectedTransport.network
                      }
                    </strong>
                  </div>
                )}

                {selectedTransport.iata && (
                  <div className="place-detail-box">
                    <span>
                      IATA
                    </span>

                    <strong>
                      {
                        selectedTransport.iata
                      }
                    </strong>
                  </div>
                )}

                {selectedTransport.icao && (
                  <div className="place-detail-box">
                    <span>
                      ICAO
                    </span>

                    <strong>
                      {
                        selectedTransport.icao
                      }
                    </strong>
                  </div>
                )}

                {selectedTransport.uicRef && (
                  <div className="place-detail-box">
                    <span>
                      UIC
                    </span>

                    <strong>
                      {
                        selectedTransport.uicRef
                      }
                    </strong>
                  </div>
                )}

                {selectedTransport.ref && (
                  <div className="place-detail-box">
                    <span>
                      Reference
                    </span>

                    <strong>
                      {
                        selectedTransport.ref
                      }
                    </strong>
                  </div>
                )}

                {selectedTransport.address && (
                  <div className="place-detail-box full-width">
                    <span>
                      ADDRESS
                    </span>

                    <strong>
                      {
                        selectedTransport.address
                      }
                    </strong>
                  </div>
                )}

                {renderRouteSection(
                  selectedTransport
                )}

                <button
                  type="button"
                  className="back-to-location-button"
                  onClick={() => {
                    setSelectedTransport(
                      null
                    );

                    setRouteData(
                      null
                    );

                    setRouteError(
                      ""
                    );
                  }}
                >
                  Back to transport list
                </button>
              </div>
            </>
          )}

          {!selectedTouristPlace &&
            !selectedTransport &&
            !selectedHotel &&
            !selectedFood && (
            <>
              <div className="location-panel-top">
                <span className="panel-eyebrow">
                  {activeCategory ===
                  "tourist"
                    ? "TOURIST PLACES"
                    : activeCategory ===
                      "railway"
                    ? "RAILWAY"
                    : activeCategory ===
                      "bus"
                    ? "BUS"
                    : activeCategory ===
                      "airport"
                    ? "AIRPORT"
                    : activeCategory ===
                      "hotel"
                    ? "HOTELS"
                    : "FOOD & RESTAURANTS"}
                </span>

                <h2>
                  {selectedLocation
                    ? selectedLocation.name ||
                      "Selected Location"
                    : "No location selected"}
                </h2>

                <p>
                  {selectedLocation
                    ? "Explore nearby information from this location."
                    : "Search a location to begin."}
                </p>
              </div>

              {selectedLocation &&
                !selectedLocationIsAdministrative && (
                  <div className="radius-section">
                    <div className="radius-heading">
                      <span>
                        SEARCH RADIUS
                      </span>

                      <strong>
                        {radius} km
                      </strong>
                    </div>

                    <div className="radius-options">
                      {[5, 10, 25].map(
                        (value) => (
                          <button
                            type="button"
                            key={
                              value
                            }
                            className={
                              radius ===
                              value
                                ? "radius-button active"
                                : "radius-button"
                            }
                            onClick={() =>
                              handleRadiusChange(
                                value
                              )
                            }
                          >
                            {value} km
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

              {selectedLocation &&
                selectedLocationIsAdministrative && (
                  <div className="administrative-note">
                    <span>
                      STATE / UNION TERRITORY
                    </span>

                    <p>
                      This is an administrative
                      area. Search a city or landmark
                      inside it to explore nearby
                      tourist, transport, hotel and food locations.
                    </p>
                  </div>
                )}

              {selectedLocation &&
                !selectedLocationIsAdministrative && (
                  <div className="nearby-section">
                    <div className="nearby-heading">
                      <div>
                        <span>
                          NEARBY INFORMATION
                        </span>

                        <h3>
                          {
                            getCategoryTitle()
                          }
                        </h3>
                      </div>

                      <strong>
                        {
                          activeList.length
                        }
                      </strong>
                    </div>

                    {activeCategoryLoading ? (
                      <div className="places-inline-loading">
                        Loading information...
                      </div>
                    ) : activeList.length >
                      0 ? (
                      <div className="tourist-place-list">
                        {activeList.map(
                          (
                            item,
                            index
                          ) => {
                            const isTransport =
                              [
                                "railway",
                                "bus",
                                "airport",
                              ].includes(
                                activeCategory
                              );

                            const isHotel =
                              activeCategory ===
                              "hotel";

                            return (
                              <button
                                type="button"
                                key={
                                  item.id
                                }
                                className="tourist-place-card"
                                onClick={() => {
                                  if (
                                    isTransport
                                  ) {
                                    handleTransportSelect(
                                      item
                                    );
                                  } else if (
                                    isHotel
                                  ) {
                                    handleHotelSelect(
                                      item
                                    );
                                  } else if (
                                    activeCategory ===
                                    "food"
                                  ) {
                                    handleFoodSelect(
                                      item
                                    );
                                  } else {
                                    handleTouristSelect(
                                      item
                                    );
                                  }
                                }}
                              >
                                <div className="place-card-left">
                                  <span className="place-number">
                                    {String(
                                      index +
                                        1
                                    ).padStart(
                                      2,
                                      "0"
                                    )}
                                  </span>
                                </div>

                                <div className="place-card-content">
                                  <strong>
                                    {
                                      item.name
                                    }
                                  </strong>

                                  <span>
                                    {
                                      item.category
                                    }
                                  </span>

                                  <small>
                                    {
                                      item.distanceKm
                                    }{" "}
                                    km away
                                  </small>
                                </div>

                                <span className="place-card-arrow">
                                  →
                                </span>
                              </button>
                            );
                          }
                        )}
                      </div>
                    ) : (
                      <div className="no-places-state">
                        <div className="empty-location-line"></div>

                        <p>
                          No mapped{" "}
                          {activeCategory ===
                          "tourist"
                            ? "tourist places"
                            : activeCategory ===
                              "railway"
                            ? "railway stations"
                            : activeCategory ===
                              "bus"
                            ? "bus locations"
                            : activeCategory ===
                              "airport"
                            ? "airports"
                            : activeCategory ===
                              "hotel"
                            ? "hotels"
                            : "food locations"}{" "}
                          were found within this radius.
                        </p>
                      </div>
                    )}
                  </div>
                )}

              {selectedLocation && (
                <div className="location-information">
                  <div className="info-block full-width">
                    <span>
                      Full Address
                    </span>

                    <strong>
                      {
                        selectedLocation.display_name
                      }
                    </strong>
                  </div>

                  <div className="info-block">
                    <span>
                      City
                    </span>

                    <strong>
                      {
                        locationDetails.city ||
                        "Not available"
                      }
                    </strong>
                  </div>

                  <div className="info-block">
                    <span>
                      District
                    </span>

                    <strong>
                      {
                        locationDetails.district ||
                        "Not available"
                      }
                    </strong>
                  </div>

                  <div className="info-block">
                    <span>
                      State
                    </span>

                    <strong>
                      {
                        locationDetails.state ||
                        "Not available"
                      }
                    </strong>
                  </div>

                  <div className="info-block">
                    <span>
                      Country
                    </span>

                    <strong>
                      {
                        locationDetails.country ||
                        "India"
                      }
                    </strong>
                  </div>
                </div>
              )}
            </>
          )}
        </aside>
      </main>
    </div>
  );
}

export default InteractiveMap;