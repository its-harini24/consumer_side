import { CircleMarker, MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { restaurants } from "../data/restaurants.js";
import { mapCenter, restaurantLocations } from "../data/restaurantLocations.js";
import { useToast } from "../context/ToastContext.jsx";

const restaurantIcon = L.divIcon({
  className: "quick-pickup-map-icon",
  html: '<span class="quick-pickup-map-pin"><span></span></span>',
  iconSize: [38, 46],
  iconAnchor: [19, 42],
  popupAnchor: [0, -38],
});

const selectedRestaurantIcon = L.divIcon({
  className: "quick-pickup-map-icon",
  html: '<span class="quick-pickup-map-pin is-selected"><span></span></span>',
  iconSize: [42, 50],
  iconAnchor: [21, 46],
  popupAnchor: [0, -41],
});

function MapViewUpdater({ center, zoom }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, map, zoom]);

  return null;
}

function distanceBetween([latA, lonA], [latB, lonB]) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const deltaLat = radians(latB - latA);
  const deltaLon = radians(lonB - lonA);
  const value =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(radians(latA)) * Math.cos(radians(latB)) * Math.sin(deltaLon / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function getDirectionsUrl(restaurant) {
  const address = restaurantLocations[restaurant.id]?.address ?? restaurant.address;
  const destination = `${restaurant.name}, ${address}, Bengaluru, India`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export default function RestaurantMap() {
  const { showToast } = useToast();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("a2b");
  const [mapFocus, setMapFocus] = useState(mapCenter);
  const [userPosition, setUserPosition] = useState(null);
  const [nearbyMode, setNearbyMode] = useState(false);
  const [locationError, setLocationError] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const matchingRestaurants = useMemo(
    () =>
      restaurants.filter((restaurant) =>
        `${restaurant.name} ${restaurant.address} ${restaurant.cuisine}`
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    [normalizedQuery],
  );

  const visibleRestaurants = useMemo(() => {
    if (!nearbyMode || !userPosition) return matchingRestaurants;
    return [...matchingRestaurants].sort((first, second) => {
      const firstLocation = restaurantLocations[first.id]?.coordinates;
      const secondLocation = restaurantLocations[second.id]?.coordinates;
      if (!firstLocation) return 1;
      if (!secondLocation) return -1;
      return distanceBetween(userPosition, firstLocation) - distanceBetween(userPosition, secondLocation);
    });
  }, [matchingRestaurants, nearbyMode, userPosition]);

  const selectedRestaurant = restaurants.find((restaurant) => restaurant.id === selectedId);
  const selectedLocation = restaurantLocations[selectedId];
  const mappedCount = Object.keys(restaurantLocations).length;

  const locateNearby = () => {
    setLocationError("");
    if (!navigator.geolocation) {
      setLocationError("Location access is unavailable in this browser. Search by restaurant or area instead.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextPosition = [position.coords.latitude, position.coords.longitude];
        setUserPosition(nextPosition);
        setMapFocus(nextPosition);
        setNearbyMode(true);
        const closestRestaurant = restaurants
          .filter((restaurant) => restaurantLocations[restaurant.id])
          .sort(
            (first, second) =>
              distanceBetween(nextPosition, restaurantLocations[first.id].coordinates) -
              distanceBetween(nextPosition, restaurantLocations[second.id].coordinates),
          )[0];
        if (closestRestaurant) setSelectedId(closestRestaurant.id);
      },
      (error) => {
        setNearbyMode(false);
        setLocationError(
          error.code === error.PERMISSION_DENIED
            ? "Location permission was denied. Search manually by restaurant or address."
            : "Your location couldn't be read. Search manually by restaurant or address.",
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  };

  const handleSelectRestaurant = (restaurant) => {
    setSelectedId(restaurant.id);
    const location = restaurantLocations[restaurant.id];
    if (location) setMapFocus(location.coordinates);
    else showToast("No verified OpenStreetMap pin is available for this restaurant yet.", "info");
  };

  return (
    <div className="restaurant-map-layout">
      <section className="restaurant-map-panel" aria-label="Interactive restaurant map">
        <div className="restaurant-map-toolbar">
          <label className="map-search-field">
            <span className="sr-only">Search restaurants or addresses</span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                const nextQuery = event.target.value;
                setQuery(nextQuery);
                setNearbyMode(false);
                const firstMatch = restaurants.find((restaurant) =>
                  `${restaurant.name} ${restaurant.address} ${restaurant.cuisine}`
                    .toLowerCase()
                    .includes(nextQuery.trim().toLowerCase()),
                );
                if (firstMatch) {
                  setSelectedId(firstMatch.id);
                  if (restaurantLocations[firstMatch.id]) {
                    setMapFocus(restaurantLocations[firstMatch.id].coordinates);
                  }
                }
              }}
              placeholder="Search a restaurant or address"
            />
          </label>
          <button type="button" className="outline-button map-nearby-button" onClick={locateNearby}>
            Find nearby
          </button>
        </div>

        {locationError && (
          <p className="map-location-message" role="status">
            {locationError}
          </p>
        )}

        <div className="restaurant-map-canvas">
          <MapContainer center={mapCenter} zoom={16} scrollWheelZoom className="restaurant-leaflet-map">
            <MapViewUpdater center={mapFocus} zoom={userPosition ? 14 : 16} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {visibleRestaurants.map((restaurant) => {
              const location = restaurantLocations[restaurant.id];
              if (!location) return null;

              return (
                <Marker
                  key={restaurant.id}
                  position={location.coordinates}
                  icon={selectedId === restaurant.id ? selectedRestaurantIcon : restaurantIcon}
                  eventHandlers={{
                    click: () => {
                      setSelectedId(restaurant.id);
                      setMapFocus(location.coordinates);
                    },
                  }}
                >
                  <Popup>
                    <div className="map-popup">
                      <strong>{restaurant.name}</strong>
                      <span>{location.address}</span>
                      <Link to={`/restaurant/${restaurant.id}`}>View menu</Link>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
            {userPosition && (
              <CircleMarker
                center={userPosition}
                radius={8}
                pathOptions={{ color: "#7D2D26", fillColor: "#F8C139", fillOpacity: 1, weight: 3 }}
              >
                <Popup>Your approximate location</Popup>
              </CircleMarker>
            )}
          </MapContainer>
        </div>
        <div className="map-attribution-note">
          <span>
            {mappedCount} of {restaurants.length} restaurants have a matched OpenStreetMap place pin.
            Other locations are intentionally unpinned until verified.
          </span>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors
          </a>
        </div>
      </section>

      <aside className="restaurant-map-sidebar">
        {selectedRestaurant && (
          <article className="selected-restaurant-card">
            <div className="selected-restaurant-kicker">
              <span className="selected-restaurant-pin"><span /></span>
              {selectedLocation ? "Approximate map pin" : "Location not verified"}
            </div>
            <h2>{selectedRestaurant.name}</h2>
            <p className="selected-restaurant-cuisine">{selectedRestaurant.cuisine}</p>
            <p className="selected-restaurant-address">
              {selectedLocation?.address ?? selectedRestaurant.address}
            </p>
            {selectedLocation && (
              <a
                className="selected-restaurant-osm-source"
                href={selectedLocation.source}
                target="_blank"
                rel="noreferrer"
              >
                OpenStreetMap place record
              </a>
            )}
            <div className="selected-restaurant-rating">
              <span aria-hidden="true">★</span>
              <strong>{selectedRestaurant.rating}</strong>
              <span>sample restaurant score</span>
            </div>
            <div className="selected-restaurant-hours">
              <strong>Listed hours</strong>
              <span>{selectedRestaurant.openHours}</span>
              <small>Live availability is not connected in this demo.</small>
            </div>
            <div className="selected-restaurant-actions">
              <a
                className="primary-button"
                href={getDirectionsUrl(selectedRestaurant)}
                target="_blank"
                rel="noreferrer"
              >
                Directions
              </a>
              <Link className="outline-button" to={`/restaurant/${selectedRestaurant.id}`}>
                View menu
              </Link>
            </div>
          </article>
        )}

        <div className="map-restaurant-list">
          <div className="map-list-heading">
            <div>
              <span className="section-kicker">
                {nearbyMode ? "Sorted from your location" : "Restaurant locations"}
              </span>
              <h2>{visibleRestaurants.length} places</h2>
            </div>
          </div>

          {visibleRestaurants.length ? (
            visibleRestaurants.map((restaurant) => {
              const location = restaurantLocations[restaurant.id];
              const distance = location && userPosition
                ? `${distanceBetween(userPosition, location.coordinates).toFixed(1)} km`
                : null;

              return (
                <button
                  key={restaurant.id}
                  type="button"
                  className={`map-restaurant-row${selectedId === restaurant.id ? " is-selected" : ""}`}
                  onClick={() => handleSelectRestaurant(restaurant)}
                >
                  <span className="map-row-marker" aria-hidden="true">
                    <span />
                  </span>
                  <span className="map-row-copy">
                    <strong>{restaurant.name}</strong>
                    <small>{restaurant.address}</small>
                    <small className={location ? "map-row-status is-mapped" : "map-row-status"}>
                      {location ? "Approximate OSM pin available" : "No verified map pin"}
                    </small>
                  </span>
                  {distance && <span className="map-row-distance">{distance}</span>}
                </button>
              );
            })
          ) : (
            <div className="map-empty-state">
              <p>No restaurants match “{query}”.</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                target="_blank"
                rel="noreferrer"
              >
                Search this address in Google Maps
              </a>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
