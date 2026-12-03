import { Check, Clock3, MapPin, Navigation, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePickupLocation } from "../context/PickupContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function LocationModal({ open, onClose }) {
  const { pickupLocation, setPickupLocation, pickupHubs } = usePickupLocation();
  const { showToast } = useToast();
  const [customArea, setCustomArea] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return undefined;
    setCustomArea("");
    setError("");
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectHub = (hubName) => {
    setPickupLocation(hubName);
    showToast(`Pickup hub switched to ${hubName}`);
    onClose();
  };

  const handleCustomSubmit = (event) => {
    event.preventDefault();
    const trimmed = customArea.trim();
    if (trimmed.length < 3) {
      setError("Please enter at least 3 characters for your pickup area.");
      return;
    }
    setPickupLocation(trimmed);
    showToast(`Pickup location updated to ${trimmed}`);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet location-modal" data-lenis-prevent>
        <div className="modal-header">
          <div>
            <span className="section-kicker">Self-Pickup Zone</span>
            <h2 id="location-modal-title">Choose Pickup Hub</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close location picker">
            <X size={18} />
          </button>
        </div>

        <p className="modal-subtitle">
          Select an express pickup zone to view nearby counters and accurate prep times.
        </p>

        <div className="hub-list">
          {pickupHubs.map((hub) => {
            const isSelected = hub.name.toLowerCase() === pickupLocation.toLowerCase();
            return (
              <button
                key={hub.id}
                type="button"
                className={`hub-option${isSelected ? " selected" : ""}`}
                onClick={() => selectHub(hub.name)}
              >
                <span className="hub-pin">
                  <MapPin size={17} />
                </span>
                <span className="hub-info">
                  <strong>{hub.name}</strong>
                  <small>{hub.address}</small>
                  <span className="hub-meta">
                    <Clock3 size={11} /> {hub.hours} · {hub.distance}
                  </span>
                </span>
                {isSelected && (
                  <span className="hub-check" aria-hidden="true">
                    <Check size={15} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <form className="custom-location-form" onSubmit={handleCustomSubmit}>
          <label className="form-field">
            Or enter a custom pickup area
            <div className="custom-location-row">
              <input
                type="text"
                value={customArea}
                onChange={(event) => {
                  setCustomArea(event.target.value);
                  setError("");
                }}
                placeholder="e.g. Koramangala 5th Block, Metro Exit"
              />
              <button type="submit" className="btn-inline-primary">
                <Navigation size={14} /> Set
              </button>
            </div>
          </label>
          {error && <p className="form-error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
