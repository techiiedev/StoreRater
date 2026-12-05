
// import { Store, LogOut, Moon, Sun } from "lucide-react";
// import { useTheme } from "../../context/ThemeContext";
// import "../../styles/admin-navigation.css";

// export default function OwnerNavigation({ user, onLogout }) {
//   const { theme, toggleTheme } = useTheme();

//   return (
//     <header className="workspace-nav">
//       <div className="workspace-nav-inner">
//         <div className="workspace-brand">
//           <span className="workspace-brand-mark">
//             <Store size={21} strokeWidth={2.2} />
//           </span>
//           <span className="workspace-brand-name">
//             Store<span>Rater</span>
//           </span>
//         </div>

//         <div className="owner-nav-label">
//           <Store size={17} />
//           <span>Store workspace</span>
//         </div>

//         <div className="workspace-nav-actions">
//           <button
//             className="workspace-theme-toggle"
//             onClick={toggleTheme}
//             title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//             aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//           >
//             {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
//           </button>

//           <div className="workspace-user">
//             <span className="workspace-avatar">
//               {user?.name?.charAt(0)?.toUpperCase() || "O"}
//             </span>
//             <span className="workspace-user-details">
//               <strong>{user?.name || "Store Owner"}</strong>
//               <small>Store Owner</small>
//             </span>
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
//       </div>
//     </header>
//   );
// }


import {
  Store,
  LogOut,
  Moon,
  Sun,
  Compass,
  KeyRound,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

import "../../styles/user-dashboard.css";
import "../../styles/admin-navigation.css";

export default function UserNavigation({ user, onLogout }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const openPasswordSettings = () => {
    navigate("/change-password");
  };

  return (
    <header className="workspace-nav">
      <div className="workspace-nav-inner">

        {/* Brand */}
        <div className="workspace-brand">
          <span className="workspace-brand-mark">
            <Store size={21} strokeWidth={2.2} />
          </span>

          <span className="workspace-brand-name">
            Store<span>Rater</span>
          </span>
        </div>

        {/* Current Page */}
        <div className="user-nav-current">
          <Compass size={17} />
          <span>Discover stores</span>
        </div>

        {/* Password Settings */}
        <button
          className="workspace-password-shortcut"
          onClick={openPasswordSettings}
          title="Change password"
          aria-label="Change password"
        >
          <KeyRound size={17} />
          <span>Password settings</span>
        </button>

        {/* Navigation Actions */}
        <div className="workspace-nav-actions">

          {/* Theme Toggle */}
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

          {/* User Details */}
          <div className="workspace-user">
            <span className="workspace-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </span>

            <span className="workspace-user-details">
              <strong>{user?.name || "User"}</strong>
              <small>Customer</small>
            </span>
          </div>

          {/* Logout */}
          <button
            className="workspace-logout"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={18} />
          </button>

        </div>
      </div>
    </header>
  );
}
