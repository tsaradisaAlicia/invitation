
import { useEffect, useState } from "react";

export default function Countdown() {
  const weddingDate = new Date("2026-12-26T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const updateCountdown = () => {
      const distance = weddingDate - Date.now();

      if (distance <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        Jours: Math.floor(distance / (1000 * 60 * 60 * 24)),
        Heures: Math.floor((distance / (1000 * 60 * 60)) % 24),
        Minutes: Math.floor((distance / (1000 * 60)) % 60),
        Secondes: Math.floor((distance / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  if (!timeLeft) {
    return <p>Le grand jour est arrivé ! ❤️</p>;
  }

  return (
    <div className="countdown">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <span>{String(value).padStart(2, "0")}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
