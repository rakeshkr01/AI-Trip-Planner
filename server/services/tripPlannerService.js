const destinationData = {
  Manali: {
    morning: ["Hidimba Temple", "Old Manali"],
    afternoon: ["Solang Valley", "Manali Mall Road"],
    evening: ["Mall Road", "Beas River"]
  },
  Jaipur: {
    morning: ["Amber Fort", "City Palace"],
    afternoon: ["Jantar Mantar", "Hawa Mahal"],
    evening: ["Albert Hall Museum", "Bapu Bazaar"]
  },
  Goa: {
    morning: ["Calangute Beach", "Baga Beach"],
    afternoon: ["Fort Aguada", "Anjuna Beach"],
    evening: ["Baga Beach", "Candolim Beach"]
  },
  "North Goa": {
    morning: ["Calangute Beach", "Baga Beach"],
    afternoon: ["Fort Aguada", "Anjuna Beach"],
    evening: ["Baga Beach", "Candolim Beach"]
  },
  "South Goa": {
    morning: ["Palolem Beach", "Colva Beach"],
    afternoon: ["Basilica of Bom Jesus", "Dudhsagar Falls"],
    evening: ["Colva Beach", "Palolem Beach"]
  },
  Udaipur: {
    morning: ["City Palace", "Jagdish Temple"],
    afternoon: ["Lake Pichola", "Saheliyon Ki Bari"],
    evening: ["Lake Pichola", "Bagore Ki Haveli"]
  },
  Kerala: {
    morning: ["Munnar Tea Gardens", "Mattupetty Dam"],
    afternoon: ["Eravikulam National Park", "Echo Point"],
    evening: ["Munnar Town", "Local Cafe"]
  },
  Munnar: {
    morning: ["Tea Gardens", "Mattupetty Dam"],
    afternoon: ["Eravikulam National Park", "Echo Point"],
    evening: ["Munnar Town", "Local Cafe"]
  },
  Rishikesh: {
    morning: ["Laxman Jhula", "Triveni Ghat"],
    afternoon: ["River Rafting", "Neer Garh Waterfall"],
    evening: ["Ganga Aarti", "Beatles Ashram"]
  },
  Shimla: {
    morning: ["The Ridge", "Jakhoo Temple"],
    afternoon: ["Mall Road", "Kufri"],
    evening: ["Mall Road", "The Ridge"]
  },
  Varanasi: {
    morning: ["Kashi Vishwanath Temple", "Assi Ghat"],
    afternoon: ["Sarnath", "Banaras Hindu University"],
    evening: ["Dashashwamedh Ghat", "Ganga Aarti"]
  },
  Agra: {
    morning: ["Taj Mahal", "Mehtab Bagh"],
    afternoon: ["Agra Fort", "Itmad-ud-Daulah"],
    evening: ["Mehtab Bagh", "Local Market"]
  },
  Mumbai: {
    morning: ["Gateway of India", "Marine Drive"],
    afternoon: ["Elephanta Caves", "Chhatrapati Shivaji Maharaj Terminus"],
    evening: ["Marine Drive", "Colaba Causeway"]
  },
  Delhi: {
    morning: ["India Gate", "Humayun's Tomb"],
    afternoon: ["Red Fort", "Qutub Minar"],
    evening: ["Connaught Place", "Akshardham Temple"]
  },
  "New Delhi": {
    morning: ["India Gate", "Humayun's Tomb"],
    afternoon: ["Red Fort", "Qutub Minar"],
    evening: ["Connaught Place", "Akshardham Temple"]
  },
  Kochi: {
    morning: ["Fort Kochi", "Chinese Fishing Nets"],
    afternoon: ["Mattancherry Palace", "Jewish Town"],
    evening: ["Marine Drive", "Fort Kochi"]
  },
  Mysore: {
    morning: ["Mysore Palace", "Devaraja Market"],
    afternoon: ["Chamundi Hills", "St. Philomena's Cathedral"],
    evening: ["Mysore Palace", "Brindavan Gardens"]
  },
  Hyderabad: {
    morning: ["Charminar", "Mecca Masjid"],
    afternoon: ["Golconda Fort", "Salar Jung Museum"],
    evening: ["Hussain Sagar Lake", "Necklace Road"]
  },
  Amritsar: {
    morning: ["Golden Temple", "Jallianwala Bagh"],
    afternoon: ["Partition Museum", "Gobindgarh Fort"],
    evening: ["Wagah Border", "Golden Temple"]
  },
  Darjeeling: {
    morning: ["Tiger Hill", "Batasia Loop"],
    afternoon: ["Darjeeling Himalayan Railway", "Peace Pagoda"],
    evening: ["Mall Road", "Chowrasta"]
  },
  Gangtok: {
    morning: ["Tsomgo Lake", "Ganesh Tok"],
    afternoon: ["Rumtek Monastery", "MG Marg"],
    evening: ["MG Marg", "Local Cafe"]
  }
};

const interestPlaces = {
  Beach: ["Beach time", "Sunset by the water"],
  Food: ["Local food tour", "Popular local restaurant"],
  Adventure: ["Adventure activity", "Outdoor activity"],
  Nature: ["Nature walk", "Scenic viewpoint"],
  Culture: ["Cultural attraction", "Local cultural experience"],
  "Historical Places": ["Historical monument", "Heritage site"],
  Shopping: ["Local market", "Shopping street"],
  Wildlife: ["Wildlife attraction", "Nature reserve"]
};

const formatTime = (hour, minute = 0) => {
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${String(displayHour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${suffix}`;
};

const getDestinationPlaces = (destination, dayIndex) => {
  const data = destinationData[destination];

  if (!data) {
    return [
      `${destination} Main Attraction`,
      `${destination} Local Market`,
      `${destination} Scenic Spot`
    ];
  }

  return [
    data.morning[dayIndex % data.morning.length],
    data.morning[(dayIndex + 1) % data.morning.length],
    data.afternoon[dayIndex % data.afternoon.length]
  ];
};

const getInterestPlace = (destination, interests, dayIndex) => {
  const places = interests.flatMap(
    (interest) => interestPlaces[interest] || []
  );

  if (places.length === 0) {
    return null;
  }

  return `${places[dayIndex % places.length]} in ${destination}`;
};

const buildItinerary = ({
  destination,
  days,
  budget,
  interests = [],
  travelType,
  travelPreference
}) => {
  const totalDays = Math.max(1, Number(days));
  const totalBudget = Number(budget);
  const dailyBudget = Math.round(totalBudget / totalDays);

  const itinerary = [];

  for (let day = 0; day < totalDays; day += 1) {
    const destinationPlaces = getDestinationPlaces(
      destination,
      day
    );

    const interestPlace = getInterestPlace(
      destination,
      interests,
      day
    );

    const activities = [
      {
        time: "08:00 AM",
        activity: "🍳 Breakfast",
        type: "Breakfast"
      },
      {
        time: "09:00 AM",
        activity: `🏛️ ${destinationPlaces[0]}`,
        type: "Morning"
      },
      {
        time: "11:00 AM",
        activity: `🛍️ ${destinationPlaces[1]}`,
        type: "Morning"
      },
      {
        time: "01:00 PM",
        activity: "🍛 Lunch",
        type: "Lunch"
      },
      {
        time: "03:00 PM",
        activity: `🏔️ ${destinationPlaces[2]}`,
        type: "Afternoon"
      },
      {
        time: "06:30 PM",
        activity: "🏨 Return to Hotel",
        type: "Rest"
      },
      {
        time: "08:00 PM",
        activity: "🍽️ Dinner",
        type: "Dinner"
      }
    ];

    if (interestPlace) {
      activities.splice(5, 0, {
        time: "05:00 PM",
        activity: `❤️ ${interestPlace}`,
        type: "Interest"
      });
    }

    itinerary.push({
      day: day + 1,
      title: `DAY ${day + 1}`,
      budget: dailyBudget,
      activities
    });
  }

  return {
    destination,
    days: totalDays,
    budget: totalBudget,
    dailyBudget,
    travelType,
    travelPreference,
    interests,
    itinerary
  };
};

module.exports = {
  buildItinerary
};