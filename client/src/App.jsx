import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import MyProfile from "./pages/MyProfile";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      {/* 1. Standalone Route: No Sidebar, No Layout */}
      <Route path="/login" element={<Login />} />

      {/* 2. Wrapped Routes: Everything inside here will have the Sidebar */}
      <Route 
        path="/*" 
        element={
          <Layout>
            <Routes>
              {/* Default redirect to dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/myProfile" element={<MyProfile />} />
            </Routes>
          </Layout>
        } 
      />
    </Routes>
  );
}

export default App;