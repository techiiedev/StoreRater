
// import {
//   LayoutDashboard,
//   Users,
//   Store,
//   Star,
//   LogOut,
//   Menu,
//   X,
//   ChevronDown,
//   Sun,
//   Moon,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import "../../styles/admin-navigation.css";
// import { useTheme } from "../../context/ThemeContext";

// const navigationItems = [
//   { id: "overview", label: "Overview", icon: LayoutDashboard },
//   { id: "users", label: "Users", icon: Users },
//   { id: "stores", label: "Stores", icon: Store },
//   { id: "ratings", label: "Ratings", icon: Star },
// ];

// export default function AdminNavigation({
//   activeTab,
//   setActiveTab,
//   user,
//   onLogout,
// }) {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const selectTab = (tab) => {
//     setActiveTab(tab);
//     setMobileMenuOpen(false);
//   };

//   const navigate = useNavigate();

//   const { theme, toggleTheme } = useTheme();

//   return (
//     <header className="workspace-nav">
//       <div className="workspace-nav-inner">
//         <button
//           className="workspace-brand"
//           onClick={() => selectTab("overview")}
//           aria-label="StoreRater home"
//         >
//           <span className="workspace-brand-mark">
//             <Store size={21} strokeWidth={2.2} />
//           </span>
//           <span className="workspace-brand-name">
//             Store<span>Rater</span>
//           </span>
//         </button>

        

//         <nav className="workspace-links" aria-label="Main navigation">
//           {navigationItems.map(({ id, label, icon: Icon }) => (
//             <button
//               key={id}
//               className={`workspace-link ${
//                 activeTab === id ? "active" : ""
//               }`}
//               onClick={() => selectTab(id)}
//             >
//               <Icon size={17} />
//               <span>{label}</span>
//             </button>
//           ))}
//         </nav>

//         <div className="workspace-nav-actions">

//             <button
//                 className="workspace-theme-toggle"
//                 onClick={toggleTheme}
//                 title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//                 aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//                 >
//                 {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
//             </button>
//           <div className="workspace-user">
//             <span className="workspace-avatar">
//               {user?.name?.charAt(0)?.toUpperCase() || "A"}
//             </span>
//             <span className="workspace-user-details">
//               <strong>{user?.name || "Administrator"}</strong>
//               <small>Administrator</small>
//             </span>
//             <ChevronDown size={15} />
//           </div>

//           <button
//             className="workspace-logout"
//             onClick={onLogout}
//             title="Sign out"
//             aria-label="Sign out"
//           >
//             <LogOut size={18} />
//           </button>
//         </div>

//         <button
//           className="workspace-mobile-toggle"
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           aria-label="Toggle navigation"
//           aria-expanded={mobileMenuOpen}
//         >
//           {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
//         </button>
//       </div>

//       {mobileMenuOpen && (
//         <nav className="workspace-mobile-menu">
//           {navigationItems.map(({ id, label, icon: Icon }) => (
//             <button
//               key={id}
//               className={`workspace-mobile-link ${
//                 activeTab === id ? "active" : ""
//               }`}
//               onClick={() => selectTab(id)}
//             >
//               <Icon size={18} />
//               {label}
//             </button>
//           ))}

//             <button
//                 className="workspace-mobile-link"
//                 onClick={toggleTheme}
//                 >
//                 {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
//                 Switch to {theme === "dark" ? "Light" : "Dark"} Mode
//             </button>
//           <button className="workspace-mobile-link logout" onClick={onLogout}>
//             <LogOut size={18} />
//             Sign out
//           </button>
//         </nav>
//       )}
//     </header>
//   );
// }


import {
  LayoutDashboard,
  Users,
  Store,
  Star,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  KeyRound,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../../styles/admin-navigation.css";
import { useTheme } from "../../context/ThemeContext";

const navigationItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: Users },
  { id: "stores", label: "Stores", icon: Store },
  { id: "ratings", label: "Ratings", icon: Star },
];

export default function AdminNavigation({
  activeTab,
  setActiveTab,
  user,
  onLogout,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const selectTab = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const openPasswordSettings = () => {
    setMobileMenuOpen(false);
    navigate("/change-password");
  };

  return (
    <header className="workspace-nav">
      <div className="workspace-nav-inner">

        {/* Brand */}
        <button
          className="workspace-brand"
          onClick={() => selectTab("overview")}
          aria-label="StoreRater home"
        >
          <span className="workspace-brand-mark">
            <Store size={21} strokeWidth={2.2} />
          </span>

          <span className="workspace-brand-name">
            Store<span>Rater</span>
          </span>
        </button>

        {/* Desktop Password Shortcut */}
        <button
          className="workspace-password-shortcut"
          onClick={openPasswordSettings}
          title="Change password"
          aria-label="Change password"
        >
          <KeyRound size={17} />
          <span>Password settings</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="workspace-links" aria-label="Main navigation">
          {navigationItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`workspace-link ${
                activeTab === id ? "active" : ""
              }`}
              onClick={() => selectTab(id)}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="workspace-nav-actions">

          <button
            className="workspace-theme-toggle"
            onClick={toggleTheme}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>

          <div className="workspace-user">
            <span className="workspace-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </span>

            <span className="workspace-user-details">
              <strong>{user?.name || "Administrator"}</strong>
              <small>Administrator</small>
            </span>

            <ChevronDown size={15} />
          </div>

          <button
            className="workspace-logout"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={18} />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="workspace-mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="workspace-mobile-menu">

          {navigationItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`workspace-mobile-link ${
                activeTab === id ? "active" : ""
              }`}
              onClick={() => selectTab(id)}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}

          <button
            className="workspace-mobile-link"
            onClick={openPasswordSettings}
          >
            <KeyRound size={18} />
            Password settings
          </button>

          <button
            className="workspace-mobile-link"
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
            Switch to {theme === "dark" ? "Light" : "Dark"} Mode
          </button>

          <button
            className="workspace-mobile-link logout"
            onClick={onLogout}
          >
            <LogOut size={18} />
            Sign out
          </button>

        </nav>
      )}
    </header>
  );
}
