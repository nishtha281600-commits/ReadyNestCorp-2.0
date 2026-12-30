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

function Home() {
  return (
    <>
      <Navbar />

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
</Routes>
    </BrowserRouter>
  );
}

export default App;