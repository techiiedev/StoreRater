
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Store,
  Star,
  Users,
  RefreshCw,
  MapPin,
  Mail,
  CalendarDays,
  TrendingUp,
  ChevronDown,
  MessageSquare,
} from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import OwnerNavigation from "../components/owner/OwnerNavigation";
import "../styles/owner-dashboard.css";

const getPayload = (response) =>
  response?.data?.data ?? response?.data ?? {};

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getCustomers = (store) => {
  const customers =
    store.ratedUsers ??
    store.rated_users ??
    store.ratings ??
    store.users ??
    [];

  return Array.isArray(customers) ? customers : [];
};

function RatingStars({ rating }) {
  const value = Math.round(Number(rating) || 0);

  return (
    <div className="owner-rating-stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={15}
          fill={star <= value ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

function OwnerStoreCard({ store }) {
  const [expanded, setExpanded] = useState(false);

  const customers = getCustomers(store);
  const average = Number(
    store.averageRating ?? store.average_rating ?? 0
  );
  const totalRatings = Number(
    store.totalRatings ?? store.total_ratings ?? customers.length
  );

  return (
    <article className="owner-store-card">
      <div className="owner-store-top">
        <div className="owner-store-icon">
          <Store size={23} />
        </div>

        <span className="owner-store-status">
          <span />
          Active store
        </span>
      </div>

      <div className="owner-store-info">
        <h3>{store.name || "Unnamed store"}</h3>

        <p>
          <MapPin size={15} />
          {store.address || "Address unavailable"}
        </p>

        {store.email && (
          <p>
            <Mail size={15} />
            {store.email}
          </p>
        )}
      </div>

      <div className="owner-store-metrics">
        <div className="owner-average">
          <strong>{average > 0 ? average.toFixed(1) : "—"}</strong>
          <span>/ 5</span>
          <RatingStars rating={average} />
          <small>Average rating</small>
        </div>

        <div className="owner-total-ratings">
          <strong>{totalRatings}</strong>
          <span>Customer ratings</span>
        </div>
      </div>

      <button
        className={`owner-customer-toggle ${expanded ? "expanded" : ""}`}
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
      >
        <span>
          <Users size={17} />
          View rated customers ({customers.length})
        </span>
        <ChevronDown size={18} />
      </button>

      {expanded && (
        <div className="owner-customer-list">
          {customers.length > 0 ? (
            customers.map((customer, index) => {
              const customerName =
                customer.userName ??
                customer.user_name ??
                customer.name ??
                customer.user?.name ??
                "Customer";

              const customerEmail =
                customer.userEmail ??
                customer.user_email ??
                customer.email ??
                customer.user?.email ??
                "Email unavailable";

              const rating = Number(customer.rating) || 0;

              const ratingDate =
                customer.createdAt ??
                customer.created_at ??
                customer.updated_at;

              return (
                <div
                  className="owner-customer-row"
                  key={
                    customer.id ??
                    customer.userId ??
                    customer.user_id ??
                    `${customerEmail}-${index}`
                  }
                >
                  <div className="owner-customer-avatar">
                    {customerName.charAt(0).toUpperCase()}
                  </div>

                  <div className="owner-customer-details">
                    <strong>{customerName}</strong>
                    <span>{customerEmail}</span>
                    <small>
                      <CalendarDays size={12} />
                      {formatDate(ratingDate)}
                    </small>
                  </div>

                  <div className="owner-customer-rating">
                    <Star size={16} fill="currentColor" />
                    <strong>{rating}/5</strong>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="owner-no-customers">
              <MessageSquare size={20} />
              <span>No customers have rated this store yet.</span>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function OwnerDashboard() {
  const { user, logout } = useAuth();

  const [dashboard, setDashboard] = useState({
    totalStores: 0,
    totalRatings: 0,
    stores: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/owner/dashboard");
      const payload = getPayload(response);

      const stores = payload.stores ?? payload.items ?? [];

      setDashboard({
        totalStores: Number(
          payload.totalStores ??
          payload.total_stores ??
          stores.length
        ),
        totalRatings: Number(
          payload.totalRatings ??
          payload.total_ratings ??
          0
        ),
        stores: Array.isArray(stores) ? stores : [],
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your store dashboard. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const filteredStores = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return dashboard.stores;

    return dashboard.stores.filter((store) =>
      [store.name, store.address, store.email]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [dashboard.stores, search]);

  const averageAcrossStores = useMemo(() => {
    const total = dashboard.stores.reduce(
      (sum, store) => sum + Number(
        store.averageRating ?? store.average_rating ?? 0
      ),
      0
    );

    const ratedStores = dashboard.stores.filter(
      (store) =>
        Number(store.totalRatings ?? store.total_ratings ?? 0) > 0
    ).length;

    return ratedStores ? (total / ratedStores).toFixed(1) : "—";
  }, [dashboard.stores]);

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <div className="owner-dashboard">
      <OwnerNavigation user={user} onLogout={handleLogout} />

      <main className="owner-dashboard-main">
        <section className="owner-welcome">
          <div>
            <span className="owner-eyebrow">OWNER WORKSPACE</span>
            <h1>
              Your stores.
              <br />
              <span>Your customers' voices.</span>
            </h1>
            <p>
              Monitor customer feedback, understand store performance,
              and see what customers think about your business.
            </p>
          </div>

          <div className="owner-welcome-decoration">
            <TrendingUp size={64} strokeWidth={1.2} />
          </div>
        </section>

        <section className="owner-stats-grid">
          <div className="owner-stat-card">
            <span className="owner-stat-icon">
              <Store size={21} />
            </span>
            <div>
              <small>Total stores</small>
              <strong>{dashboard.totalStores}</strong>
            </div>
          </div>

          <div className="owner-stat-card">
            <span className="owner-stat-icon">
              <Star size={21} />
            </span>
            <div>
              <small>Total ratings</small>
              <strong>{dashboard.totalRatings}</strong>
            </div>
          </div>

          <div className="owner-stat-card">
            <span className="owner-stat-icon">
              <TrendingUp size={21} />
            </span>
            <div>
              <small>Average store rating</small>
              <strong>{averageAcrossStores}</strong>
            </div>
          </div>
        </section>

        <section className="owner-stores-section">
          <div className="owner-section-heading">
            <div>
              <h2>Your stores</h2>
              <p>Store performance and customer feedback.</p>
            </div>

            <button
              className="owner-refresh-button"
              onClick={fetchDashboard}
              disabled={loading}
              aria-label="Refresh dashboard"
              title="Refresh dashboard"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          <label className="owner-search">
            <Store size={18} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your stores..."
              aria-label="Search your stores"
            />
          </label>

          {error && (
            <div className="owner-error-message">
              {error}
            </div>
          )}

          {loading ? (
            <div className="owner-loading">
              <span className="owner-spinner" />
              <p>Loading your store performance...</p>
            </div>
          ) : filteredStores.length > 0 ? (
            <div className="owner-stores-grid">
              {filteredStores.map((store, index) => (
                <OwnerStoreCard
                  key={store.id ?? index}
                  store={store}
                />
              ))}
            </div>
          ) : (
            <div className="owner-empty-state">
              <Store size={30} />
              <h3>
                {search ? "No matching stores" : "No stores assigned"}
              </h3>
              <p>
                {search
                  ? "Try searching with another name or address."
                  : "There are no stores associated with your account yet."}
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
