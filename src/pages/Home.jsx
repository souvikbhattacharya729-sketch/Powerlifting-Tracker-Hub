import DashboardCard from "../components/DashboardCard";

function Home() {
  const squat = 140;
  const bench = 70;
  const deadlift = 120;

  const total = squat + bench + deadlift;

  return (
    <main className="max-w-6xl mx-auto p-4">
      <main className="mb-8">
        <h1 className="text-4xl font-bold">
          Welcome, Souvik
        </h1>

        <p className="text-gray-600 mt-2">
          Athlete Performance Dashboard
        </p>
      </main>

      <main className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DashboardCard
          title="Squat"
          value={`${squat} kg`}
        />

        <DashboardCard
          title="Bench"
          value={`${bench} kg`}
        />

        <DashboardCard
          title="Deadlift"
          value={`${deadlift} kg`}
        />

        <DashboardCard
          title="Total"
          value={`${total} kg`}
        />
      </main>
    </main>
  );
}

export default Home;