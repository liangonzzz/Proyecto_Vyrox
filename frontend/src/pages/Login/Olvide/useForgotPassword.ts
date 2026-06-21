import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const useForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const setErrorTemp = (msg: string) => {
    setError(msg);
    setTimeout(() => setError(""), 2000);
  };

  const validate = () => {
    if (!email.trim()) { setErrorTemp("El correo es obligatorio."); return false; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { setErrorTemp("Ingresa un correo válido."); return false; }
    setError("");
    return true;
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // await authService.forgotPassword(email);
      console.log("Enviando enlace a:", email);
      setSent(true);
    } catch (err) {
      setErrorTemp("Ocurrió un error. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => navigate("/");

  return {
    email, setEmail,
    loading, sent, error,
    handleSubmit,
    goToLogin,
  };
};