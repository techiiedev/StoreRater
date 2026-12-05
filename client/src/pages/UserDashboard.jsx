
import { useCallback, useEffect, useState } from "react";
import {
  Search,
  MapPin,
  Star,
  Store,
  SlidersHorizontal,
  RefreshCw,
  MessageSquare,
} from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import UserNavigation from "../components/user/UserNavigation";
import "../styles/user-dashboard.css";

const getPayload = (response) =>
  response?.data?.data ?? response?.data ?? {};

const StarRating = ({
  value = 0,
  interactive = false,
  onChange,
  size = 19,
}) => {
  const [hovered, setHovered] = useState(0);

  return (
    <div
      className={`store-stars ${interactive ? "interactive" : ""}`}
      onMouseLeave={() => setHovered(0)}
      role={interactive ? "group" : "img"}
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= (hovered || value);

        return (
          <button
            key={star}
            type="button"
            className={`store-star ${active ? "filled" : ""}`}
            style={{ "--star-size": `${size}px` }}
            disabled={!interactive}
            onMouseEnter={() => interactive && setHovered(star)}
            onFocus={() => interactive && setHovered(star)}
            onBlur={() => interactive && setHovered(0)}
            onClick={() => onChange?.(star)}
            aria-label={`Rate ${star} out of 5`}
          >
            <Star size={size} fill={active ? "currentColor" : "none"} />
          </button>
        );
      })}
    </div>
  );
};

function StoreCard({ store, onRate, saving }) {
  const [selectedRating, setSelectedRating] = useState(
    Number(store.userRating) || 0
  );

  useEffect(() => {
    setSelectedRating(Number(store.userRating) || 0);
  }, [store.userRating]);

  const overallRating = Number(store.overallRating) || 0;
  const totalRatings = Number(store.totalRatings) || 0;
  const hasRated = Number(store.userRating) > 0;

  const handleSubmit = async () => {
    if (selectedRating < 1 || selectedRating > 5) return;
    await onRate(store.id, selectedRating);
  };

  return (
    <article className="discovery-card">
      <div className="discovery-card-top">
        <div className="store-avatar">
          <Store size={24} />
        </div>
        <span className="store-rating-count">
          {totalRatings} {totalRatings === 1 ? "rating" : "ratings"}
        </span>
      </div>

      <div className="discovery-store-info">
        <h3>{store.name}</h3>
        <p className="store-address">
          <MapPin size={15} />
          <span>{store.address}</span>
        </p>
      </div>

      <div className="store-overall-rating">
        <div>
          <strong>
            {overallRating > 0 ? overallRating.toFixed(1) : "—"}
          </strong>
          <span> / 5</span>
        </div>
        <StarRating value={Math.round(overallRating)} />
        <small>Overall rating</small>
      </div>

      <div className="your-rating-section">
        <div className="your-rating-heading">
          <span>Your rating</span>
          {hasRated && <span className="rated-label">Already rated</span>}
        </div>

        <StarRating
          value={selectedRating}
          interactive
          onChange={setSelectedRating}
          size={23}
        />

        <button
          className="rating-submit-button"
          onClick={handleSubmit}
          disabled={
            selectedRating < 1 ||
            saving ||
            selectedRating === Number(store.userRating)
          }
        >
          {saving
            ? "Saving..."
            : hasRated
              ? "Update rating"
              : "Submit rating"}
        </button>
      </div>
    </article>
  );
}

export default function UserDashboard() {
  const { user, logout } = useAuth();

  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingStoreId, setSavingStoreId] = useState(null);
  const [notice, setNotice] = useState("");
  const [showRatedOnly, setShowRatedOnly] = useState(false);

  const fetchStores = useCallback(async (searchTerm = "") => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/stores", {
        params: {
          name: searchTerm || undefined,
          address: searchTerm || undefined,
        },
      });

      const payload = getPayload(response);
      const storeList = payload.stores ?? payload.items ?? [];

      setStores(Array.isArray(storeList) ? storeList : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "We couldn't load stores. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStores(search.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [search, fetchStores]);

  const handleRating = async (storeId, rating) => {
    setSavingStoreId(storeId);
    setNotice("");
    setError("");

    try {
      await api.put(`/ratings/${storeId}`, { rating });

      setStores((currentStores) =>
        currentStores.map((store) => {
          if (store.id !== storeId) return store;

          const oldRating = Number(store.userRating);
          const oldTotal = Number(store.totalRatings) || 0;
          const oldAverage = Number(store.overallRating) || 0;

          const newTotal = oldRating ? oldTotal : oldTotal + 1;
          const newAverage = oldRating
            ? oldAverage + (rating - oldRating) / Math.max(oldTotal, 1)
            : (oldAverage * oldTotal + rating) / Math.max(newTotal, 1);

          return {
            ...store,
            userRating: rating,
            totalRatings: newTotal,
            overallRating: Number(newAverage.toFixed(2)),
          };
        })
      );

      setNotice("Your rating has been saved successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save your rating. Please try again."
      );
    } finally {
      setSavingStoreId(null);
    }
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  const visibleStores = showRatedOnly
    ? stores.filter((store) => Number(store.userRating) > 0)
    : stores;

  const ratedCount = stores.filter(
    (store) => Number(store.userRating) > 0
  ).length;

  return (
    <div className="user-dashboard">
      <UserNavigation user={user} onLogout={handleLogout} />

      <main className="user-dashboard-main">
        <section className="user-welcome-section">
          <div>
            <span className="eyebrow">YOUR LOCAL STORE DIRECTORY</span>
            <h1>
              Find a store.
              <br />
              <span>Share your experience.</span>
            </h1>
            <p>
              Explore stores, see what customers think, and help others
              choose with confidence.
            </p>
          </div>

          <div className="welcome-decoration" aria-hidden="true">
            <Store size={66} strokeWidth={1.1} />
          </div>
        </section>

        <section className="user-dashboard-toolbar">
          <div className="discovery-heading">
            <div>
              <h2>Explore stores</h2>
              <p>Discover and rate stores in your directory.</p>
            </div>
            <div className="discovery-count">
              <strong>{stores.length}</strong>
              <span>stores loaded</span>
            </div>
          </div>

          <div className="discovery-controls">
            <label className="store-search">
              <Search size={19} />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by store name or address..."
                aria-label="Search stores by name or address"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </label>

            <button
              className={`rated-filter ${showRatedOnly ? "active" : ""}`}
              onClick={() => setShowRatedOnly((value) => !value)}
            >
              <SlidersHorizontal size={17} />
              {showRatedOnly ? "Showing my ratings" : "My ratings"}
              {ratedCount > 0 && <span>{ratedCount}</span>}
            </button>

            <button
              className="refresh-stores"
              onClick={() => fetchStores(search.trim())}
              disabled={loading}
              aria-label="Refresh stores"
              title="Refresh stores"
            >
              <RefreshCw size={17} className={loading ? "spinning" : ""} />
            </button>
          </div>
        </section>

        {notice && (
          <div className="user-notice success-notice">
            <MessageSquare size={17} />
            {notice}
          </div>
        )}

        {error && (
          <div className="user-notice error-notice">
            {error}
          </div>
        )}

        {loading ? (
          <div className="store-loading">
            <span className="loading-spinner" />
            <p>Finding stores for you...</p>
          </div>
        ) : visibleStores.length > 0 ? (
          <section className="discovery-grid">
            {visibleStores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                onRate={handleRating}
                saving={savingStoreId === store.id}
              />
            ))}
          </section>
        ) : (
          <div className="store-empty-state">
            <span className="empty-store-icon">
              <Store size={30} />
            </span>
            <h3>
              {showRatedOnly
                ? "No ratings yet"
                : search
                  ? "No matching stores"
                  : "No stores available"}
            </h3>
            <p>
              {showRatedOnly
                ? "Stores you rate will appear here."
                : search
                  ? "Try a different store name or address."
                  : "There are currently no stores to display."}
            </p>
            {showRatedOnly && (
              <button onClick={() => setShowRatedOnly(false)}>
                Explore all stores
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
