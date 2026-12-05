import { Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const titles = {
  overview: {
    title: "Overview",
    subtitle: "A snapshot of your StoreRater platform.",
  },
  users: {
    title: "User management",
    subtitle: "Manage accounts, roles and user information.",
  },
  stores: {
    title: "Store management",
    subtitle: "Manage registered stores and their performance.",
  },
};

export default function AdminHeader({ activeTab, onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const current = titles[activeTab] || titles.overview;

  return (
    <header className="admin-header">
      {/* <button
        className="mobile-menu-button"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu size={21} />
      </button> */}

      <div className="admin-header-title">
        <span className="admin-breadcrumb">STORERATER / ADMIN</span>
        <h1>{current.title}</h1>
        <p>{current.subtitle}</p>
      </div>

      <button
        className="theme-toggle admin-theme-toggle"
        onClick={toggleTheme}
        title="Switch theme"
      >
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        <span>{theme === "dark" ? "Day mode" : "Night mode"}</span>
      </button>
    </header>
  );
}