import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  CirclePlus,
  Eye,
  Filter,
  Search,
  ShieldCheck,
  Star,
  Store,
  Users,
  X,
} from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import AdminNavigation from "../components/admin/AdminNavigation";
import AdminHeader from "../components/admin/AdminHeader";
import StatCard from "../components/admin/StatCard";
import AdminModal from "../components/admin/AdminModal";

const initialUserForm = {
  name: "",
  email: "",
  address: "",
  password: "",
  role: "user",
};

const initialStoreForm = {
  name: "",
  email: "",
  address: "",
  ownerUserId: "",
};

function getPayload(response) {
  return response?.data?.data ?? response?.data ?? {};
}

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function RoleBadge({ role }) {
  const labels = {
    admin: "Administrator",
    user: "Normal user",
    store_owner: "Store owner",
  };

  return (
    <span className={`role-badge role-${role}`}>
      {labels[role] || role}
    </span>
  );
}

function EmptyState({ message }) {
  return (
    <div className="admin-empty">
      <Store size={28} />
      <p>{message}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);

  const [loading, setLoading] = useState(false);
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  const [filters, setFilters] = useState({
    search: "",
    role: "",
    sortBy: "created_at",
    sortOrder: "desc",
  });

  const [modal, setModal] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [userForm, setUserForm] = useState(initialUserForm);
  const [storeForm, setStoreForm] = useState(initialStoreForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const [userFormTouched, setUserFormTouched] = useState(false);
  const [storeFormTouched, setStoreFormTouched] = useState(false);

  const userFormValid =
    userForm.name.trim().length >= 20 &&
    userForm.name.trim().length <= 60 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userForm.email.trim()) &&
    userForm.address.trim().length > 0 &&
    userForm.address.length <= 400 &&
    /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(userForm.password) &&
    ["admin", "user", "store_owner"].includes(userForm.role);

  const storeFormValid =
    storeForm.name.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(storeForm.email.trim()) &&
    storeForm.address.trim().length > 0 &&
    storeForm.address.length <= 400 &&
    Boolean(storeForm.ownerUserId);

  const fetchDashboard = useCallback(async () => {
    try {
      const response = await api.get("/admin/dashboard");
      const payload = getPayload(response);
      setStats(payload.stats ?? payload);
    } catch (error) {
      setPageError(
        error.response?.data?.message || "Unable to load dashboard statistics."
      );
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    const params = {
      page,
      limit: 10,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
    };

    if (filters.search.trim()) params.name = filters.search.trim();
    if (filters.role) params.role = filters.role;

    const response = await api.get("/admin/users", { params });
    const payload = getPayload(response);

    setUsers(payload.users ?? []);
    setPagination(
      payload.pagination ?? {
        page,
        limit: 10,
        total: (payload.users ?? []).length,
        totalPages: 1,
      }
    );
  }, [page, filters]);

  const fetchStores = useCallback(async () => {
    const params = {
      page,
      limit: 10,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
    };

    if (filters.search.trim()) {
      params.name = filters.search.trim();
    }

    const response = await api.get("/admin/stores", { params });
    const payload = getPayload(response);

    setStores(payload.stores ?? []);
    setPagination(
      payload.pagination ?? {
        page,
        limit: 10,
        total: (payload.stores ?? []).length,
        totalPages: 1,
      }
    );
  }, [page, filters]);

  const fetchOwners = useCallback(async () => {
    try {
      const response = await api.get("/admin/users", {
        params: {
          role: "store_owner",
          page: 1,
          limit: 100,
          sortBy: "name",
          sortOrder: "asc",
        },
      });

      const payload = getPayload(response);
      setOwners(payload.users ?? []);
    } catch {
      setOwners([]);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
    fetchOwners();
  }, [fetchDashboard, fetchOwners]);

  useEffect(() => {
    if (activeTab === "users") {
      setLoading(true);
      setPageError("");

      fetchUsers()
        .catch((error) => {
          setPageError(
            error.response?.data?.message || "Unable to load users."
          );
        })
        .finally(() => setLoading(false));
    }

    if (activeTab === "stores") {
      setLoading(true);
      setPageError("");

      fetchStores()
        .catch((error) => {
          setPageError(
            error.response?.data?.message || "Unable to load stores."
          );
        })
        .finally(() => setLoading(false));
    }
  }, [activeTab, fetchUsers, fetchStores]);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setPage(1);
    setFilters({
      search: "",
      role: "",
      sortBy: "created_at",
      sortOrder: "desc",
    });
    setPageError("");
    setSuccessMessage("");
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      window.location.href = "/login";
    }
  };

  const showCreateUser = () => {
    setUserForm(initialUserForm);
    setUserFormTouched(false);
    setFormError("");
    setModal("user");
  };

  const showCreateStore = async () => {
    await fetchOwners();
    setStoreForm(initialStoreForm);
    setStoreFormTouched(false);
    setFormError("");
    setModal("store");
  };

  const handleCreateUser = async (event) => {
    event.preventDefault();
    setUserFormTouched(true);
    setFormError("");

    if (!userFormValid) return;

    setSaving(true);

    try {
      await api.post("/admin/users", {
        ...userForm,
        name: userForm.name.trim(),
        email: userForm.email.trim(),
        address: userForm.address.trim(),
      });

      setModal("");
      setSuccessMessage("User account created successfully.");
      await Promise.all([fetchDashboard(), fetchOwners()]);

      if (activeTab === "users") await fetchUsers();
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to create user."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCreateStore = async (event) => {
    event.preventDefault();
    setStoreFormTouched(true);
    setFormError("");

    if (!storeFormValid) return;

    setSaving(true);

    try {
      await api.post("/admin/stores", {
        ...storeForm,
        ownerUserId: Number(storeForm.ownerUserId),
        name: storeForm.name.trim(),
        email: storeForm.email.trim(),
        address: storeForm.address.trim(),
      });

      setModal("");
      setSuccessMessage("Store created successfully.");
      await fetchDashboard();

      if (activeTab === "stores") await fetchStores();
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to create store."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleUserDetails = async (id) => {
    setFormError("");
    setSelectedUser(null);
    setModal("details");

    try {
      const response = await api.get(`/admin/users/${id}`);
      const payload = getPayload(response);
      setSelectedUser(payload.user ?? payload);
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to load user details."
      );
    }
  };

  const updateFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  };

  const toggleSort = (field) => {
    setFilters((current) => ({
      ...current,
      sortBy: field,
      sortOrder:
        current.sortBy === field && current.sortOrder === "asc"
          ? "desc"
          : "asc",
    }));
    setPage(1);
  };

  const totalPages = Math.max(
    1,
    Number(pagination.totalPages || 1)
  );

  const pageNumbers = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => {
      const start = Math.max(
        1,
        Math.min(page - 2, totalPages - 4)
      );
      return start + index;
    }
  );

  return (
    <div className="admin-app">
      <AdminNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
        />

      <main className="admin-main">
        {/* <AdminHeader
          activeTab={activeTab}
          onMenuClick={() => setMobileOpen(true)}
        /> */}

        <div className="admin-content">
          {pageError && (
            <div className="admin-alert admin-alert-error">
              {pageError}
              <button onClick={() => setPageError("")}><X size={15} /></button>
            </div>
          )}

          {successMessage && (
            <div className="admin-alert admin-alert-success">
              {successMessage}
              <button onClick={() => setSuccessMessage("")}><X size={15} /></button>
            </div>
          )}

          {activeTab === "overview" && (
            <section className="admin-overview">
              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">PLATFORM OVERVIEW</span>
                  <h2>Good to see you, {user?.name?.split(" ")[0] || "Admin"}.</h2>
                  <p>Here is what's happening across your platform.</p>
                </div>

                <span className="live-indicator">
                  <span /> System overview
                </span>
              </div>

              <div className="stats-grid">
                <StatCard
                  label="Total users"
                  value={stats.totalUsers}
                  description="Registered platform accounts"
                  icon={Users}
                  accent="forest"
                />
                <StatCard
                  label="Total stores"
                  value={stats.totalStores}
                  description="Stores registered on platform"
                  icon={Store}
                  accent="terracotta"
                />
                <StatCard
                  label="Total ratings"
                  value={stats.totalRatings}
                  description="Customer ratings submitted"
                  icon={Star}
                  accent="gold"
                />
              </div>

              <div className="overview-grid">
                <section className="overview-panel welcome-panel">
                  <span className="section-eyebrow">ADMINISTRATION</span>
                  <h3>Keep the community growing.</h3>
                  <p>
                    Add new accounts, onboard store owners and manage
                    the stores available to customers.
                  </p>

                  <div className="quick-actions">
                    <button onClick={showCreateUser}>
                      <CirclePlus size={17} /> Add a user
                    </button>
                    <button onClick={showCreateStore}>
                      <Store size={17} /> Add a store
                    </button>
                  </div>
                </section>

                <section className="overview-panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-eyebrow">QUICK ACCESS</span>
                      <h3>Management centre</h3>
                    </div>
                    <Activity size={20} />
                  </div>

                  <button
                    className="quick-link"
                    onClick={() => changeTab("users")}
                  >
                    <span className="quick-link-icon"><Users size={18} /></span>
                    <span><strong>Manage users</strong><small>View accounts and roles</small></span>
                    <ChevronRight size={17} />
                  </button>

                  <button
                    className="quick-link"
                    onClick={() => changeTab("stores")}
                  >
                    <span className="quick-link-icon"><Store size={18} /></span>
                    <span><strong>Manage stores</strong><small>Review stores and ratings</small></span>
                    <ChevronRight size={17} />
                  </button>
                </section>
              </div>
            </section>
          )}

          {activeTab === "users" && (
            <section className="management-section">
              <div className="management-heading">
                <div>
                  <span className="section-eyebrow">ACCOUNT DIRECTORY</span>
                  <h2>All users</h2>
                  <p>Search, filter and inspect platform accounts.</p>
                </div>

                <button className="action-button" onClick={showCreateUser}>
                  <CirclePlus size={17} /> Add user
                </button>
              </div>

              <div className="filter-toolbar">
                <div className="search-box">
                  <Search size={17} />
                  <input
                    value={filters.search}
                    onChange={(event) => updateFilter("search", event.target.value)}
                    placeholder="Search by name..."
                  />
                </div>

                <div className="filter-control">
                  <Filter size={15} />
                  <select
                    value={filters.role}
                    onChange={(event) => updateFilter("role", event.target.value)}
                  >
                    <option value="">All roles</option>
                    <option value="user">Normal user</option>
                    <option value="store_owner">Store owner</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>

                <select
                  className="sort-select"
                  value={`${filters.sortBy}:${filters.sortOrder}`}
                  onChange={(event) => {
                    const [sortBy, sortOrder] = event.target.value.split(":");
                    setFilters((current) => ({ ...current, sortBy, sortOrder }));
                    setPage(1);
                  }}
                >
                  <option value="created_at:desc">Newest first</option>
                  <option value="created_at:asc">Oldest first</option>
                  <option value="name:asc">Name A–Z</option>
                  <option value="name:desc">Name Z–A</option>
                  <option value="email:asc">Email A–Z</option>
                  <option value="email:desc">Email Z–A</option>
                  <option value="role:asc">Role A–Z</option>
                  <option value="role:desc">Role Z–A</option>
                </select>
              </div>

              <div className="table-card">
                <div className="table-heading">
                  <div>
                    <h3>User directory</h3>
                    <span>{pagination.total ?? users.length} accounts found</span>
                  </div>
                  <span className="table-page-label">Page {page} of {totalPages}</span>
                </div>

                <div className="table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>USER</th>
                        <th>EMAIL</th>
                        <th>ROLE</th>
                        <th>ADDRESS</th>
                        <th>JOINED</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr><td colSpan="6" className="table-message">Loading users...</td></tr>
                      ) : users.length === 0 ? (
                        <tr><td colSpan="6"><EmptyState message="No users match your search." /></td></tr>
                      ) : (
                        users.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="table-user">
                                <span className="user-avatar">{getInitials(item.name)}</span>
                                <strong>{item.name}</strong>
                              </div>
                            </td>
                            <td>{item.email}</td>
                            <td><RoleBadge role={item.role} /></td>
                            <td className="address-cell">{item.address}</td>
                            <td>{formatDate(item.created_at)}</td>
                            <td>
                              <button
                                className="icon-action"
                                title="View details"
                                onClick={() => handleUserDetails(item.id)}
                              >
                                <Eye size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                <Pagination
                  page={page}
                  totalPages={totalPages}
                  pageNumbers={pageNumbers}
                  setPage={setPage}
                />
              </div>
            </section>
          )}

          {activeTab === "stores" && (
            <section className="management-section">
              <div className="management-heading">
                <div>
                  <span className="section-eyebrow">STORE DIRECTORY</span>
                  <h2>Registered stores</h2>
                  <p>Review store information and customer ratings.</p>
                </div>

                <button className="action-button" onClick={showCreateStore}>
                  <CirclePlus size={17} /> Add store
                </button>
              </div>

              <div className="filter-toolbar">
                <div className="search-box">
                  <Search size={17} />
                  <input
                    value={filters.search}
                    onChange={(event) => updateFilter("search", event.target.value)}
                    placeholder="Search stores by name..."
                  />
                </div>

                <select
                  className="sort-select"
                  value={`${filters.sortBy}:${filters.sortOrder}`}
                  onChange={(event) => {
                    const [sortBy, sortOrder] = event.target.value.split(":");
                    setFilters((current) => ({ ...current, sortBy, sortOrder }));
                    setPage(1);
                  }}
                >
                  <option value="created_at:desc">Newest first</option>
                  <option value="created_at:asc">Oldest first</option>
                  <option value="name:asc">Name A–Z</option>
                  <option value="name:desc">Name Z–A</option>
                  <option value="email:asc">Email A–Z</option>
                  <option value="email:desc">Email Z–A</option>
                  <option value="rating:desc">Highest rated</option>
                  <option value="rating:asc">Lowest rated</option>
                </select>
              </div>

              <div className="table-card">
                <div className="table-heading">
                  <div>
                    <h3>Store directory</h3>
                    <span>{pagination.total ?? stores.length} stores found</span>
                  </div>
                  <span className="table-page-label">Page {page} of {totalPages}</span>
                </div>

                <div className="table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>STORE</th>
                        <th>EMAIL</th>
                        <th>ADDRESS</th>
                        <th>RATING</th>
                        <th>REVIEWS</th>
                        <th>ADDED</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr><td colSpan="6" className="table-message">Loading stores...</td></tr>
                      ) : stores.length === 0 ? (
                        <tr><td colSpan="6"><EmptyState message="No stores match your search." /></td></tr>
                      ) : (
                        stores.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="table-user">
                                <span className="store-avatar"><Store size={17} /></span>
                                <strong>{item.name}</strong>
                              </div>
                            </td>
                            <td>{item.email}</td>
                            <td className="address-cell">{item.address}</td>
                            <td>
                              <span className="rating-value">
                                <Star size={14} fill="currentColor" />
                                {Number(item.averageRating || 0).toFixed(1)}
                              </span>
                            </td>
                            <td>{item.totalRatings ?? 0}</td>
                            <td>{formatDate(item.created_at)}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                <Pagination
                  page={page}
                  totalPages={totalPages}
                  pageNumbers={pageNumbers}
                  setPage={setPage}
                />
              </div>
            </section>
          )}
        </div>
      </main>

      {modal === "user" && (
        <AdminModal
          title="Create user account"
          subtitle="Add an administrator, normal user or store owner."
          onClose={() => setModal("")}
        >
          <form className="admin-form" onSubmit={handleCreateUser} noValidate>
            <div className="admin-form-field">
              <label>Full name</label>
              <input
                value={userForm.name}
                maxLength={60}
                placeholder="Enter full name"
                onChange={(event) => setUserForm({ ...userForm, name: event.target.value })}
                onBlur={() => setUserFormTouched(true)}
              />
              {userFormTouched && (userForm.name.trim().length < 20 || userForm.name.trim().length > 60) && (
                <small className="form-hint-error">Name must contain 20–60 characters.</small>
              )}
            </div>

            <div className="admin-form-field">
              <label>Email address</label>
              <input
                type="email"
                value={userForm.email}
                placeholder="name@example.com"
                onChange={(event) => setUserForm({ ...userForm, email: event.target.value })}
                onBlur={() => setUserFormTouched(true)}
              />
              {userFormTouched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userForm.email.trim()) && (
                <small className="form-hint-error">Enter a valid email address.</small>
              )}
            </div>

            <div className="admin-form-field">
              <label>Address</label>
              <textarea
                value={userForm.address}
                maxLength={400}
                placeholder="Enter address"
                onChange={(event) => setUserForm({ ...userForm, address: event.target.value })}
                onBlur={() => setUserFormTouched(true)}
              />
              {userFormTouched && !userForm.address.trim() && (
                <small className="form-hint-error">Address is required.</small>
              )}
            </div>

            <div className="admin-form-field">
              <label>Temporary password</label>
              <input
                type="password"
                value={userForm.password}
                maxLength={16}
                placeholder="8–16 characters"
                onChange={(event) => setUserForm({ ...userForm, password: event.target.value })}
                onBlur={() => setUserFormTouched(true)}
              />
              {userFormTouched && !/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(userForm.password) && (
                <small className="form-hint-error">Use 8–16 characters, one uppercase and one special character.</small>
              )}
            </div>

            <div className="admin-form-field">
              <label>Account role</label>
              <select
                value={userForm.role}
                onChange={(event) => setUserForm({ ...userForm, role: event.target.value })}
              >
                <option value="user">Normal user</option>
                <option value="store_owner">Store owner</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            {formError && <div className="form-error">{formError}</div>}

            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={() => setModal("")}>Cancel</button>
              <button type="submit" className="action-button" disabled={!userFormValid || saving}>
                {saving ? "Creating..." : "Create account"}
              </button>
            </div>
          </form>
        </AdminModal>
      )}

      {modal === "store" && (
        <AdminModal
          title="Register a store"
          subtitle="Connect a store to an existing store-owner account."
          onClose={() => setModal("")}
        >
          <form className="admin-form" onSubmit={handleCreateStore} noValidate>
            <div className="admin-form-field">
              <label>Store name</label>
              <input
                value={storeForm.name}
                placeholder="Enter store name"
                onChange={(event) => setStoreForm({ ...storeForm, name: event.target.value })}
                onBlur={() => setStoreFormTouched(true)}
              />
              {storeFormTouched && !storeForm.name.trim() && (
                <small className="form-hint-error">Store name is required.</small>
              )}
            </div>

            <div className="admin-form-field">
              <label>Store email</label>
              <input
                type="email"
                value={storeForm.email}
                placeholder="store@example.com"
                onChange={(event) => setStoreForm({ ...storeForm, email: event.target.value })}
                onBlur={() => setStoreFormTouched(true)}
              />
              {storeFormTouched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(storeForm.email.trim()) && (
                <small className="form-hint-error">Enter a valid email address.</small>
              )}
            </div>

            <div className="admin-form-field">
              <label>Store address</label>
              <textarea
                value={storeForm.address}
                maxLength={400}
                placeholder="Enter complete store address"
                onChange={(event) => setStoreForm({ ...storeForm, address: event.target.value })}
                onBlur={() => setStoreFormTouched(true)}
              />
              {storeFormTouched && (!storeForm.address.trim() || storeForm.address.length > 400) && (
                <small className="form-hint-error">Address is required and must not exceed 400 characters.</small>
              )}
            </div>

            <div className="admin-form-field">
              <label>Store owner</label>
              <select
                value={storeForm.ownerUserId}
                onChange={(event) => setStoreForm({ ...storeForm, ownerUserId: event.target.value })}
                onBlur={() => setStoreFormTouched(true)}
              >
                <option value="">Select a store owner</option>
                {owners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} — {owner.email}
                  </option>
                ))}
              </select>
              {owners.length === 0 && (
                <small className="form-hint-error">No store-owner accounts found. Create a store owner first.</small>
              )}
            </div>

            {formError && <div className="form-error">{formError}</div>}

            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={() => setModal("")}>Cancel</button>
              <button type="submit" className="action-button" disabled={!storeFormValid || saving}>
                {saving ? "Registering..." : "Register store"}
              </button>
            </div>
          </form>
        </AdminModal>
      )}

      {modal === "details" && (
        <AdminModal
          title="User details"
          subtitle="Account information and store-owner rating summary."
          onClose={() => {
            setModal("");
            setSelectedUser(null);
            setFormError("");
          }}
        >
          {formError ? (
            <div className="form-error">{formError}</div>
          ) : !selectedUser ? (
            <div className="detail-loading">Loading user details...</div>
          ) : (
            <div className="user-detail">
              <div className="detail-profile">
                <span className="detail-avatar">{getInitials(selectedUser.name)}</span>
                <div>
                  <h3>{selectedUser.name}</h3>
                  <RoleBadge role={selectedUser.role} />
                </div>
              </div>

              <div className="detail-row"><span>Email</span><strong>{selectedUser.email}</strong></div>
              <div className="detail-row"><span>Address</span><strong>{selectedUser.address}</strong></div>
              <div className="detail-row"><span>Joined</span><strong>{formatDate(selectedUser.created_at)}</strong></div>

              {selectedUser.role === "store_owner" && (
                <div className="owner-detail-rating">
                  <span>STORE OWNER RATING</span>
                  <strong>
                    <Star size={18} fill="currentColor" />
                    {selectedUser.averageRating == null
                      ? "No ratings yet"
                      : Number(selectedUser.averageRating).toFixed(2)}
                  </strong>
                </div>
              )}
            </div>
          )}
        </AdminModal>
      )}
    </div>
  );
}

function Pagination({ page, totalPages, pageNumbers, setPage }) {
  return (
    <div className="table-pagination">
      <span>Page {page} of {totalPages}</span>

      <div className="pagination-controls">
        <button
          disabled={page <= 1}
          onClick={() => setPage((current) => Math.max(1, current - 1))}
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        {pageNumbers.map((number) => (
          <button
            key={number}
            className={number === page ? "current-page" : ""}
            onClick={() => setPage(number)}
          >
            {number}
          </button>
        ))}

        <button
          disabled={page >= totalPages}
          onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          aria-label="Next page"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}