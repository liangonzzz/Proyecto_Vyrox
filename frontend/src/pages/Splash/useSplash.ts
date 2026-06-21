import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const phrases = [
  "El dolor que sientes hoy es la fuerza que sentirás mañana.",
  "Cada repetición te acerca a quien quieres ser.",
  "No pares cuando estés cansado, para cuando hayas terminado.",
  "Tu único límite eres tú mismo.",
  "Pequeños progresos siguen siendo progresos.",
];

export const useSplash = () => {
  const navigate = useNavigate();
  const motivationalPhrase = phrases[Math.floor(Math.random() * phrases.length)];

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return { motivationalPhrase };
};