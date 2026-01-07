import "./App.css";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import StudentCard from "./components/StudentCard";
import Timer from "./components/Timer";
import Counter from "./components/Counter";
import Theme from "./components/Theme";

function App() {
  return (
    <BrowserRouter>
      
      {/* Top Right Navigation Bar */}
      <div className="top-nav">
        <NavLink to="/studentcard" className="nav-link">Home</NavLink>
        <NavLink to="/timer" className="nav-link">⏱ Timer</NavLink>
        <NavLink to="/counter" className="nav-link">➕ Counter</NavLink>
        <NavLink to="/theme" className="nav-link">🎨 Theme</NavLink>
      </div>

      {/* Page Routes */}
      <Routes>
        <Route path="/studentcard" element={<StudentCard />} />
        <Route path="/timer" element={<Timer />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/theme" element={<Theme />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
