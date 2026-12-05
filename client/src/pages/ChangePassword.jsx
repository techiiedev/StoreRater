
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "../styles/change-password.css";

const passwordRules = [
  {
    label: "8 to 16 characters",
    test: (value) => value.length >= 8 && value.length <= 16,
  },
  {
    label: "At least one uppercase letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    label: "At least one special character",
    test: (value) => /[^A-Za-z0-9]/.test(value),
  },
];

function PasswordField({
  label,
  value,
  onChange,
  placeholder,
  show,
  setShow,
  onBlur,
  error,
  autoComplete,
}) {
  return (
    <div className="password-field">
      <label>{label}</label>

      <div className={`password-input-wrap ${error ? "invalid" : ""}`}>
        <KeyRound size={17} />

        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
        />

        <button
          type="button"
          className="password-visibility"
          onClick={() => setShow((current) => !current)}
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && <small className="password-field-error">{error}</small>}
    </div>
  );
}

export default function ChangePassword() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isPasswordValid = passwordRules.every((rule) =>
    rule.test(newPassword)
  );

  const currentPasswordError =
    touched.currentPassword && !currentPassword
      ? "Enter your current password."
      : "";

  const newPasswordError =
    touched.newPassword && !isPasswordValid
      ? "Your new password does not meet all requirements."
      : "";

  const confirmPasswordError =
    touched.confirmPassword && confirmPassword !== newPassword
      ? "Passwords do not match."
      : "";

  const isFormValid =
    currentPassword.length > 0 &&
    isPasswordValid &&
    confirmPassword.length > 0 &&
    newPassword === confirmPassword &&
    currentPassword !== newPassword;

  const dashboardPath =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "store_owner"
        ? "/owner"
        : "/dashboard";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setTouched({
      currentPassword: true,
      newPassword: true,
      confirmPassword: true,
    });

    setError("");
    setSuccess("");

    if (!isFormValid) return;

    setLoading(true);

    try {
      await api.patch("/auth/password", {
        currentPassword,
        newPassword,
      });

      setSuccess("Your password has been updated successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTouched({});
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update your password. Please check your current password and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="change-password-page">
      <div className="password-page-top">
        <button
          className="password-back-button"
          onClick={() => navigate(dashboardPath)}
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </button>
      </div>

      <section className="password-card">
        <div className="password-card-icon">
          <ShieldCheck size={30} />
        </div>

        <span className="password-eyebrow">ACCOUNT SECURITY</span>

        <h1>Change your password</h1>

        <p className="password-intro">
          Choose a strong password to keep your StoreRater account secure.
        </p>

        {success && (
          <div className="password-alert password-alert-success">
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        {error && (
          <div className="password-alert password-alert-error">
            <XCircle size={18} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="password-form">
          <PasswordField
            label="Current password"
            value={currentPassword}
            onChange={(event) => {
              setCurrentPassword(event.target.value);
              setError("");
            }}
            onBlur={() =>
              setTouched((state) => ({ ...state, currentPassword: true }))
            }
            placeholder="Enter current password"
            show={showCurrent}
            setShow={setShowCurrent}
            error={currentPasswordError}
            autoComplete="current-password"
          />

          <PasswordField
            label="New password"
            value={newPassword}
            onChange={(event) => {
              setNewPassword(event.target.value);
              setError("");
            }}
            onBlur={() =>
              setTouched((state) => ({ ...state, newPassword: true }))
            }
            placeholder="Enter new password"
            show={showNew}
            setShow={setShowNew}
            error={newPasswordError}
            autoComplete="new-password"
          />

          <div className="password-rules">
            <span>Password requirements</span>

            {passwordRules.map((rule) => {
              const passed = rule.test(newPassword);

              return (
                <div
                  key={rule.label}
                  className={`password-rule ${passed ? "passed" : ""}`}
                >
                  {passed ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <XCircle size={15} />
                  )}
                  {rule.label}
                </div>
              );
            })}
          </div>

          <PasswordField
            label="Confirm new password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              setError("");
            }}
            onBlur={() =>
              setTouched((state) => ({ ...state, confirmPassword: true }))
            }
            placeholder="Re-enter new password"
            show={showConfirm}
            setShow={setShowConfirm}
            error={confirmPasswordError}
            autoComplete="new-password"
          />

          {newPassword && currentPassword === newPassword && (
            <small className="password-field-error">
              Your new password must be different from your current password.
            </small>
          )}

          <button
            type="submit"
            className="password-submit-button"
            disabled={!isFormValid || loading}
          >
            {loading ? "Updating password..." : "Update password"}
          </button>
        </form>

        <div className="password-security-note">
          <ShieldCheck size={17} />
          <span>
            Your password is securely hashed on the server. Never share it
            with anyone.
          </span>
        </div>
      </section>
    </main>
  );
}
