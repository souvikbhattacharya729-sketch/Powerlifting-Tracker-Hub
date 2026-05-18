import { useEffect, useState } from "react";

function PRTracker() {
  const [prs, setPrs] = useState({
    squat: 140,
    bench: 70,
    deadlift: 120,
  });

  useEffect(() => {
    const savedPRs = localStorage.getItem("prs");

    if (savedPRs) {
      setPrs(JSON.parse(savedPRs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("prs", JSON.stringify(prs));
  }, [prs]);

  const total =
    Number(prs.squat) +
    Number(prs.bench) +
    Number(prs.deadlift);

  return (
    <div className="bg-white p-5 rounded-lg border shadow-sm">
      <h2 className="text-xl font-semibold mb-4">
        PR Tracker
      </h2>

      <div className="grid md:grid-cols-3 gap-4">
        <input
          type="number"
          value={prs.squat}
          onChange={(e) =>
            setPrs({
              ...prs,
              squat: e.target.value,
            })
          }
          className="border rounded-lg p-2"
          placeholder="Squat"
        />

        <input
          type="number"
          value={prs.bench}
          onChange={(e) =>
            setPrs({
              ...prs,
              bench: e.target.value,
            })
          }
          className="border rounded-lg p-2"
          placeholder="Bench"
        />

        <input
          type="number"
          value={prs.deadlift}
          onChange={(e) =>
            setPrs({
              ...prs,
              deadlift: e.target.value,
            })
          }
          className="border rounded-lg p-2"
          placeholder="Deadlift"
        />
      </div>

      <p className="mt-4 text-lg font-semibold">
        Total: {total} kg
      </p>
    </div>
  );
}

export default PRTracker;