import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Store,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/ThemeToggle";
import { validateLogin } from "../utils/validation";
import "../styles/admin-navigation.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const errors = validateLogin(form);
  const isValid = Object.keys(errors).length === 0;

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  };

  const handleBlur = (event) => {
    setTouched((current) => ({
      ...current,
      [event.target.name]: true,
    }));
  };

  const fieldState = (name) => {
    if (!touched[name]) return "";
    return errors[name] ? "field-invalid" : "field-valid";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true });
    if (!isValid) return;

    setError("");
    setSubmitting(true);

    try {
      const loggedInUser = await login({
        email: form.email.trim(),
        password: form.password,
      });

      const destinations = {
        admin: "/admin",
        user: "/dashboard",
        store_owner: "/owner",
      };

      navigate(destinations[loggedInUser.role] || "/login", {
        replace: true,
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-shell">
      <header className="site-header">
        <Link
          to="/"
          className="workspace-brand"
          aria-label="StoreRater home"
        >
          <span className="workspace-brand-mark">
            <Store size={21} strokeWidth={2.2} />
          </span>
          <span className="workspace-brand-name">
            Store<span>Rater</span>
          </span>
        </Link>

        <div className="header-actions">
          <span className="header-note">A better way to choose.</span>
          <ThemeToggle />
        </div>
      </header>

      <section className="auth-layout">
        <div className="auth-intro">
          <div className="intro-kicker">
            <span className="kicker-line" />
            THE COMMUNITY MARKETPLACE
          </div>

          <h1>
            Good choices <br />
            start with <br />
            <span>real experiences.</span>
          </h1>

          <p className="intro-description">
            Explore stores, learn from customer experiences and share your own.
            Because a thoughtful rating makes everyone's next decision better.
          </p>

          <div className="intro-proof">
            <div className="proof-icon">
              <ShieldCheck size={19} />
            </div>
            <div>
              <strong>Built around honest feedback</strong>
              <span>Every rating contributes to a clearer picture.</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="card-topline">
            <span className="card-eyebrow">YOUR ACCOUNT</span>
            <span className="secure-label">
              <ShieldCheck size={14} /> SECURE SIGN IN
            </span>
          </div>

          <h2>Welcome back.</h2>
          <p className="card-description">
            Sign in to pick up where you left off.
          </p>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <div className={`input-control ${fieldState("email")}`}>
                <Mail size={17} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={updateField}
                  onBlur={handleBlur}
                  autoComplete="email"
                  aria-invalid={Boolean(touched.email && errors.email)}
                />
                {touched.email && !errors.email && (
                  <span className="valid-mark">✓</span>
                )}
              </div>
              {touched.email && (
                <span
                  className={`field-feedback ${
                    errors.email ? "feedback-error" : "feedback-success"
                  }`}
                >
                  {errors.email || "Email address looks good."}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>
              <div className={`input-control ${fieldState("password")}`}>
                <LockKeyhole size={17} />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={updateField}
                  onBlur={handleBlur}
                  autoComplete="current-password"
                  aria-invalid={Boolean(touched.password && errors.password)}
                />
                <button
                  type="button"
                  className="visibility-button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {touched.password && (
                <span
                  className={`field-feedback ${
                    errors.password ? "feedback-error" : "feedback-success"
                  }`}
                >
                  {errors.password || "Password entered."}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={!isValid || submitting}
            >
              <span>{submitting ? "Signing in..." : "Sign in"}</span>
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="card-divider">
            <span>NEW TO STORERATER?</span>
          </div>

          <Link to="/signup" className="secondary-button">
            Create an account <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <span>© 2026 StoreRater</span>
        <span>Rate thoughtfully. Choose confidently.</span>
      </footer>
    </main>
  );
}
