import quotes from "../data/quotes";

function MotivationQuote() {
  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="bg-white p-5 rounded-lg border shadow-sm">
      <h2 className="text-xl font-semibold mb-4">
        Motivation Quote
      </h2>

      <p className="italic text-gray-700">
        "{randomQuote}"
      </p>
    </div>
  );
}

export default MotivationQuote;