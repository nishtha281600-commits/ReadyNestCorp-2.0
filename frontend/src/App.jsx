import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Careers from "./components/Careers";
import Contact from "./components/Contact";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import "./App.css";
import WeeklyCalendar from "./pages/WeeklyCalendar";
import MyProjects from "./pages/MyProjects";
import Reviews from "./pages/Reviews";
import Attendance from "./pages/Attendance";
import LearningResources from "./pages/LearningResources";
import FluidCursor from "./FluidCursor";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStudents from "./pages/AdminStudents";
import AdminBatches from "./pages/AdminBatches";
import AdminCalendar from "./pages/AdminCalendar";
import AdminAttendance from "./pages/AdminAttendance";
import AdminProjects from "./pages/AdminProjects";
import AdminResources from "./pages/AdminResources";
import AdminAnnouncements from "./pages/AdminAnnouncements";
import StudentAnnouncements from "./pages/StudentAnnouncements";
import AdminReviews from "./pages/AdminReviews";
import ReviewerDashboard from "./pages/ReviewerDashboard";
import AdminSettings from "./pages/AdminSettings";

function Home() {
  return (
    <>
      <Navbar />
      <FluidCursor />
      <Hero />
      <About />
      <Services />
      <Careers />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route
          path="/login"
          element={<Login onBack={() => window.location.assign("/")} />}
        />
          <Route
            path="/student/attendance"
              element={<Attendance />}
          />
        <Route
          path="*"
          element={
            <main style={{ padding: "50px", textAlign: "center" }}>
              <h1>Page not found</h1>
              <Link to="/">Back to Home</Link>
            </main>
          }
        />
             <Route
  path="/student/resources"
  element={<LearningResources />}
/>

           <Route path="/student" element={<StudentDashboard />} />
         <Route path="/student/projects" element={<MyProjects />} />
      <Route path="/student/calendar" element={<WeeklyCalendar />}/>
      <Route path="/student/reviews" element={<Reviews />} />
      <Route
  path="/student/notifications"
  element={<Notifications />}
/>
<Route path="/student/profile" element={<Profile />} />
<Route path="/admin" element={<AdminDashboard />} />
<Route
  path="/admin/students"
  element={<AdminStudents />}
/>
<Route
  path="/admin/batches"
  element={<AdminBatches />}
/>
<Route
  path="/admin/calendar"
  element={<AdminCalendar />}
/>
<Route
  path="/admin/attendance"
  element={<AdminAttendance />}
/>
<Route
  path="/admin/projects"
  element={<AdminProjects />}
/>
<Route
  path="/admin/resources"
  element={<AdminResources />}
/>
<Route
  path="/admin/announcements"
  element={<AdminAnnouncements />}
/>

<Route
  path="/student/announcements"
  element={<StudentAnnouncements />}
/>
<Route
  path="/admin/reviews"
  element={<AdminReviews />}
/>

<Route
  path="/reviewer"
  element={<ReviewerDashboard />}
/>
<Route
  path="/admin/settings"
  element={<AdminSettings />}
/>
</Routes>
    </BrowserRouter>
  );
}

export default App;