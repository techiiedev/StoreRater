import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MapPin,
  Store,
  UserRound,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/ThemeToggle";
import { validateSignup } from "../utils/validation";
import "../styles/admin-navigation.css";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const errors = validateSignup(form);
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

  const feedback = (name, successMessage) => {
    if (!touched[name]) return null;

    return (
      <span
        className={`field-feedback ${
          errors[name] ? "feedback-error" : "feedback-success"
        }`}
      >
        {errors[name] || successMessage}
      </span>
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setTouched({
      name: true,
      email: true,
      address: true,
      password: true,
    });

    if (!isValid) return;

    setError("");
    setSubmitting(true);

    try {
      await signup({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
      });

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create your account."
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

      <section className="auth-layout signup-layout">
        <div className="auth-intro">
          <div className="intro-kicker">
            <span className="kicker-line" />
            JOIN THE COMMUNITY
          </div>

          <h1>
            Your voice
            <br />
            makes every
            <br />
            <span>rating count.</span>
          </h1>

          <p className="intro-description">
            Create your account and become part of a community that values
            genuine experiences over guesswork.
          </p>

          <div className="signup-points">
            <div><span>01</span> Discover stores and services</div>
            <div><span>02</span> Share your honest experience</div>
            <div><span>03</span> Update your ratings anytime</div>
          </div>

          <div className="intro-decoration" aria-hidden="true">
            <span className="deco-ring deco-ring-one" />
            <span className="deco-ring deco-ring-two" />
            <span className="deco-dot" />
          </div>
        </div>

        <div className="auth-card signup-card">
          <div className="card-topline">
            <span className="card-eyebrow">GET STARTED</span>
            <span className="secure-label">FREE ACCOUNT</span>
          </div>

          <h2>Create your account.</h2>
          <p className="card-description">
            A few details and you're ready to go.
          </p>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="name">Full name</label>
              <div className={`input-control ${fieldState("name")}`}>
                <UserRound size={17} />
                <input
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={updateField}
                  onBlur={handleBlur}
                  minLength={20}
                  maxLength={60}
                  autoComplete="name"
                  aria-invalid={Boolean(touched.name && errors.name)}
                />
                {touched.name && !errors.name && (
                  <span className="valid-mark">✓</span>
                )}
              </div>
              {feedback("name", "Name looks good.")}
            </div>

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
              {feedback("email", "Email address looks good.")}
            </div>

            <div className="form-field">
              <label htmlFor="address">Address</label>
              <div className={`input-control ${fieldState("address")}`}>
                <MapPin size={17} />
                <input
                  id="address"
                  name="address"
                  placeholder="Your residential address"
                  value={form.address}
                  onChange={updateField}
                  onBlur={handleBlur}
                  maxLength={400}
                  autoComplete="street-address"
                  aria-invalid={Boolean(touched.address && errors.address)}
                />
                {touched.address && !errors.address && (
                  <span className="valid-mark">✓</span>
                )}
              </div>
              {feedback("address", "Address looks good.")}
            </div>

            <div className="form-field">
              <label htmlFor="password">Create password</label>
              <div className={`input-control ${fieldState("password")}`}>
                <LockKeyhole size={17} />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={updateField}
                  onBlur={handleBlur}
                  minLength={8}
                  maxLength={16}
                  autoComplete="new-password"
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
              {feedback("password", "Password meets the requirements.")}
              <span className="password-hint">
                8–16 characters · One uppercase letter · One special character
              </span>
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={!isValid || submitting}
            >
              <span>{submitting ? "Creating account..." : "Create account"}</span>
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="card-divider">
            <span>ALREADY HAVE AN ACCOUNT?</span>
          </div>

          <Link to="/login" className="secondary-button">
            Sign in instead <ArrowRight size={16} />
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
