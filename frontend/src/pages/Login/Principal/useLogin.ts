import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const setErrorTemp = (msg: string) => {
    setError(msg);
    setTimeout(() => setError(""), 2000);
  };

  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    const prev = {
      width: root.style.width,
      maxWidth: root.style.maxWidth,
      margin: root.style.margin,
      border: root.style.borderInline ?? root.style.border,
      textAlign: root.style.textAlign,
    };
    root.style.width = "100%";
    root.style.maxWidth = "100%";
    root.style.margin = "0";
    root.style.borderInline = "none";
    root.style.textAlign = "left";
    return () => {
      root.style.width = prev.width;
      root.style.maxWidth = prev.maxWidth;
      root.style.margin = prev.margin;
      root.style.borderInline = prev.border;
      root.style.textAlign = prev.textAlign;
    };
  }, []);

  const validate = () => {
    if (!email.trim()) { setErrorTemp("El correo es obligatorio."); return false; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { setErrorTemp("Ingresa un correo válido."); return false; }
    if (!password.trim()) { setErrorTemp("La contraseña es obligatoria."); return false; }
    setError("");
    return true;
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // await authService.login({ email, password });
      console.log("Login:", { email, password });
    } catch (err) {
      setErrorTemp("Correo o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  };

  const goToForgotPassword = () => navigate("/forgot-password");
  const goToRegister = () => navigate("/register");

  return {
    email, setEmail,
    password, setPassword,
    showPassword, setShowPassword,
    loading, error,
    handleSubmit,
    goToForgotPassword,
    goToRegister,
  };
};