import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto p-4 flex flex-wrap gap-4 items-center justify-between">
        <h1 className="text-2xl font-bold text-sky-600">
          Powerlifting Hub
        </h1>

        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <Link to="/">Home</Link>

          <Link to="/workout">Workout</Link>

          <Link to="/countdown">Countdown</Link>

          

          <Link to="/tracker">Tracker</Link>

          <Link to="/motivation">Motivation</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;