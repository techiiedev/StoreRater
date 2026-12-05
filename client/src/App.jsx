// import { Navigate, Route, Routes } from "react-router-dom";
// import { useAuth } from "./context/AuthContext";
// import ProtectedRoute from "./components/ProtectedRoute";
// import LoadingScreen from "./components/LoadingScreen";

// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import AdminDashboard from "./pages/AdminDashboard";
// import UserDashboard from "./pages/UserDashboard";
// import OwnerDashboard from "./pages/OwnerDashboard";
// import ChangePassword from "./pages/ChangePassword";

// export default function App() {
//   const { user, loading } = useAuth();

//   if (loading) return <LoadingScreen />;

//   const dashboardByRole = {
//     admin: "/admin",
//     user: "/dashboard",
//     store_owner: "/owner",
//   };

//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={
//           <Navigate
//             to={user ? dashboardByRole[user.role] : "/login"}
//             replace
//           />
//         }
//       />

//       <Route
//         path="/login"
//         element={
//           user ? (
//             <Navigate to={dashboardByRole[user.role]} replace />
//           ) : (
//             <Login />
//           )
//         }
//       />

      

//       <Route
//         path="/signup"
//         element={user ? <Navigate to="/dashboard" replace /> : <Signup />}
//       />

//       <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
//         <Route path="/admin" element={<AdminDashboard />} />
//       </Route>

//       <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
//         <Route path="/dashboard" element={<UserDashboard />} />
//       </Route>

//       <Route element={<ProtectedRoute allowedRoles={["store_owner"]} />}>
//         <Route path="/owner" element={<OwnerDashboard />} />
//       </Route>

//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }


import { Navigate, Route, Routes } from "react-router-dom";

import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoadingScreen from "./components/LoadingScreen";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import ChangePassword from "./pages/ChangePassword";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  const dashboardByRole = {
    admin: "/admin",
    user: "/dashboard",
    store_owner: "/owner",
  };

  return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={
          <Navigate
            to={user ? dashboardByRole[user.role] : "/login"}
            replace
          />
        }
      />

      {/* Login */}
      <Route
        path="/login"
        element={
          user ? (
            <Navigate
              to={dashboardByRole[user.role]}
              replace
            />
          ) : (
            <Login />
          )
        }
      />

      {/* Signup */}
      <Route
        path="/signup"
        element={
          user ? (
            <Navigate
              to={dashboardByRole[user.role]}
              replace
            />
          ) : (
            <Signup />
          )
        }
      />

      {/* Password Management - All Authenticated Roles */}
      <Route
        element={
          <ProtectedRoute
            allowedRoles={["admin", "user", "store_owner"]}
          />
        }
      >
        <Route
          path="/change-password"
          element={<ChangePassword />}
        />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />
      </Route>

      {/* Normal User Routes */}
      <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route
          path="/dashboard"
          element={<UserDashboard />}
        />
      </Route>

      {/* Store Owner Routes */}
      <Route
        element={<ProtectedRoute allowedRoles={["store_owner"]} />}
      >
        <Route
          path="/owner"
          element={<OwnerDashboard />}
        />
      </Route>

      {/* Fallback */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}
