import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import PrivateRoute from "./components/PrivateRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/student/Dashboard";
import AddExpense from "./pages/student/AddExpense";
import ManageExpenses from "./pages/student/ManageExpenses";
import StudentBudget from "./pages/student/Budget";
import StudentAnalytics from "./pages/student/Analytics";
import History from "./pages/student/History";
import Receipt from "./pages/student/Receipt";
import StudentProfile from "./pages/student/Profile";

import AdminDashboard from "./pages/admin/Dashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import AllExpenses from "./pages/admin/AllExpenses";
import Reports from "./pages/admin/Reports";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminProfile from "./pages/admin/Profile";

// Compulsory First Registration Page on open/load when unauthenticated
const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/register" replace />;
  return <Navigate to={user.role === "admin" ? "/admin/dashboard" : "/student/dashboard"} replace />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* Student routes */}
            <Route
              path="/student/dashboard"
              element={
                <PrivateRoute role="student">
                  <StudentDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/add-expense"
              element={
                <PrivateRoute role="student">
                  <AddExpense />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/manage-expenses"
              element={
                <PrivateRoute role="student">
                  <ManageExpenses />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/budget"
              element={
                <PrivateRoute role="student">
                  <StudentBudget />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/analytics"
              element={
                <PrivateRoute role="student">
                  <StudentAnalytics />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/history"
              element={
                <PrivateRoute role="student">
                  <History />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/receipt"
              element={
                <PrivateRoute role="student">
                  <Receipt />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/profile"
              element={
                <PrivateRoute role="student">
                  <StudentProfile />
                </PrivateRoute>
              }
            />

            {/* Admin routes */}
            <Route
              path="/admin/dashboard"
              element={
                <PrivateRoute role="admin">
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/manage-students"
              element={
                <PrivateRoute role="admin">
                  <ManageStudents />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/all-expenses"
              element={
                <PrivateRoute role="admin">
                  <AllExpenses />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <PrivateRoute role="admin">
                  <Reports />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <PrivateRoute role="admin">
                  <AdminAnalytics />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/profile"
              element={
                <PrivateRoute role="admin">
                  <AdminProfile />
                </PrivateRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />


            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
