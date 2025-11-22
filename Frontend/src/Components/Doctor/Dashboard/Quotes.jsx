import { useState, useEffect } from "react";

export default function QuoteCard() {
  const quotes = [
    `“The good physician treats the disease; the great physician treats the patient who has the disease.” — William Osler`,

    `“To cure sometimes, to relieve often, to comfort always.” — Hippocrates`,

    `“Wherever the art of medicine is loved, there is also a love of humanity.” — Hippocrates`,

    `“The best way to find yourself is to lose yourself in the service of others.” — Mahatma Gandhi`,

    `“Caring for the mind is as important as caring for the body, for both are deeply intertwined.”`,

    `“Every patient carries a story, a struggle, and a hope — listen carefully and treat kindly.”`,

    `“Healing is a matter of time, but it is sometimes also a matter of opportunity.” — Hippocrates`,

    `“Doctors are not just healers of bodies but also of hearts, minds, and spirits.”`,
  ];

  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, []);

  return (
    <div className="max-w-6xl mx-auto mt-12 bg-indigo-100 text-indigo-900 p-8 rounded-3xl shadow-lg italic text-center text-lg md:text-xl font-semibold select-none">
      <span className="text-4xl leading-none mb-2 block">🧠</span>
      {quote}
    </div>
  );
}
