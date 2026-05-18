import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Workout from "./pages/Workout";
import Countdown from "./pages/Countdown";

import Tracker from "./pages/Tracker";
import Motivation from "./pages/Motivation";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/workout"
          element={<Workout />}
        />

        <Route
          path="/countdown"
          element={<Countdown />}
        />

        

        <Route
          path="/tracker"
          element={<Tracker />}
        />

        <Route
          path="/motivation"
          element={<Motivation />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;