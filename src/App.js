// App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Homepage from "./Tutorial/pages/Homepage";
import Classroom from "./Tutorial/pages/Classroom";
import Dashboard from "./Tutorial/pages/Dashboard";
import Navbar from "./Tutorial/components/Navbar";
import Footer from "./Tutorial/components/Footer";
import AdminLogin from "./Tutorial/pages/AdminLogin";
import StudentsSection from "./Tutorial/pages/StudentsSection";
import StudentLogin from "./Tutorial/pages/StudentLogin";

// Protected Route Component
const ProtectedRoute = ({ children, role }) => {
  const adminToken = localStorage.getItem("token"); // Admin token
  const studentToken = localStorage.getItem("studentToken"); // Student token

  if (role === "admin" && !adminToken) {
    return <Navigate to="/admin" replace />;
  }

  if (role === "student" && !studentToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Homepage />} />
        <Route 
          path="/classroom" 
          element={
            <ProtectedRoute role="student">
              <Classroom />
            </ProtectedRoute>
          } 
        />
        <Route path="/admin" element={<AdminLogin/>} />
        <Route path="/login" element={<StudentLogin/>} />
        <Route 
          path="/students" 
          element={
            <ProtectedRoute role="admin">
              <StudentsSection />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute role="admin">
              <Dashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <AnimatedRoutes />
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
