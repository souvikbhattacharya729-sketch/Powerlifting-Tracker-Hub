function DashboardCard({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-lg border shadow-sm">
      <h2 className="text-gray-500 text-sm">{title}</h2>

      <p className="text-2xl font-bold mt-2">
        {value}
      </p>
    </div>
  );
}

export default DashboardCard;