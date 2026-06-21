import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

export const useChangePassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const setErrorTemp = (msg: string) => {
    setError(msg);
    setTimeout(() => setError(""), 2000);
  };

  const validations = useMemo(() => ({
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
  }), [password]);

  const isPasswordValid = Object.values(validations).every(Boolean);

  const validate = () => {
    if (!isPasswordValid) { setErrorTemp("La contraseña no cumple los requisitos."); return false; }
    if (password !== confirm) { setErrorTemp("Las contraseñas no coinciden."); return false; }
    setError("");
    return true;
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // await authService.changePassword(password);
      console.log("Contraseña actualizada:", password);
    } catch (err) {
      setErrorTemp("Ocurrió un error. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => navigate("/");

  return {
    password, setPassword,
    confirm, setConfirm,
    showPassword, setShowPassword,
    showConfirm, setShowConfirm,
    validations, isPasswordValid,
    loading, error,
    handleSubmit,
    goToLogin,
  };
};