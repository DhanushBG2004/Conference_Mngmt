import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DemoRequest from "./components/DemoRequest";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDash";
import ThankYou from "./components/ThankYou";
import CreateEvent from "./pages/CreateEvent";
import EventSuccess from "./pages/EventSuccess";
import ViewEvents from "./pages/ViewEvents";


function App() {
  return (
    <div className="bg-[#02153d] min-h-screen">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/demo" element={<DemoRequest />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/event-success" element={<EventSuccess />} />
          <Route path="/myevents" element={<ViewEvents />} />
        </Routes>
      </Router>
    </div>
    
  );
}

export default App;
