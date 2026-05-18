import { useState } from "react";
import workouts from "../data/workouts";

function WorkoutGenerator() {
  const [workout, setWorkout] = useState("");

  const generateWorkout = () => {
    const randomWorkout =
      workouts[Math.floor(Math.random() * workouts.length)];

    setWorkout(randomWorkout);
  };

  return (
    <div className="bg-white p-5 rounded-lg border shadow-sm">
      <h2 className="text-xl font-semibold mb-4">
        Workout Generator
      </h2>

      <button
        onClick={generateWorkout}
        className="bg-sky-500 text-white px-4 py-2 rounded-lg hover:bg-sky-600 transition"
      >
        Generate Workout
      </button>

      {workout && (
        <p className="mt-4 text-lg font-medium">
          {workout}
        </p>
      )}
    </div>
  );
}

export default WorkoutGenerator;