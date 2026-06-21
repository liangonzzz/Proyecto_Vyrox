import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const lightColors = ["#A855F7","#3B82F6","#10B981","#F59E0B","#EC4899","#06B6D4","#F97316","#6366F1","#EF4444","#14B8A6"];
const darkColors  = ["#C084FC","#60A5FA","#34D399","#FBBF24","#F472B6","#22D3EE","#FB923C","#818CF8","#F87171","#2DD4BF"];

export const useProfileSetup = () => {
  const navigate = useNavigate();
  const totalSteps = 4;

  const [step, setStep] = useState(0);
  const [name, setName] = useState("Lian Gonzalez Rippeth");
  const [showNameWarning, setShowNameWarning] = useState(false);
  const [username, setUsername] = useState("");
  const [sex, setSex] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [selectedColor, setSelectedColor] = useState("#A855F7");
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");
  const [reminder, setReminder] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const drawing = useRef(false);

  const colors = theme === "dark" ? darkColors : lightColors;

  const showError = (msg: string) => {
    setError(msg);
    setTimeout(() => setError(""), 3000);
  };

  const showReminder = (msg: string) => {
    setReminder(msg);
    setTimeout(() => setReminder(""), 3000);
  };

  useEffect(() => {
    if (!colors.includes(selectedColor)) {
      setSelectedColor(colors[0]);
    }
  }, [theme]);

  useEffect(() => {
    if (step === 3 && checked) {
      initCanvas();
    }
  }, [step, checked]);

  const handleNameFocus = () => {
    setShowNameWarning(true);
    setTimeout(() => setShowNameWarning(false), 3000);
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
  };

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = theme === "dark" ? "#fff" : "#111";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";

    const getPos = (e: MouseEvent | TouchEvent) => {
      const r = canvas.getBoundingClientRect();
      const src = "touches" in e ? e.touches[0] : e;
      return {
        x: (src.clientX - r.left) * (canvas.width / r.width),
        y: (src.clientY - r.top) * (canvas.height / r.height),
      };
    };

    canvas.onmousedown = (e) => { drawing.current = true; const p = getPos(e); ctx.moveTo(p.x, p.y); };
    canvas.onmousemove = (e) => { if (!drawing.current) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); };
    canvas.onmouseup = () => { drawing.current = false; ctx.beginPath(); };
    canvas.ontouchstart = (e) => { e.preventDefault(); drawing.current = true; const p = getPos(e); ctx.moveTo(p.x, p.y); };
    canvas.ontouchmove = (e) => { e.preventDefault(); if (!drawing.current) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); };
    canvas.ontouchend = () => { drawing.current = false; ctx.beginPath(); };
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
  };

  const toggleChecked = () => setChecked((prev) => !prev);

  const goBack = () => { if (step > 0) setStep((s) => s - 1); };

  const goNext = () => {
    if (step === 0) {
      if (!username.trim()) {
        showError("El nombre de usuario es obligatorio.");
        return;
      }
    }

    if (step === 1) {
      if (!sex) {
        showError("Debes seleccionar tu sexo.");
        return;
      }
      if (!weight.trim() || !height.trim()) {
        showReminder("Recuerda completar tu peso y altura después.");
      }
    }

    if (step === 3) {
      if (!checked) {
        showError("Debes aceptar el compromiso para continuar.");
        return;
      }
      const canvas = canvasRef.current;
      if (!canvas) { showError("Por favor firma tu compromiso."); return; }
      const blank = document.createElement("canvas");
      blank.width = canvas.width;
      blank.height = canvas.height;
      if (canvas.toDataURL() === blank.toDataURL()) {
        showError("Por favor firma tu compromiso.");
        return;
      }
    }

    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      navigate("/home");
    }
  };

  return {
    step, totalSteps,
    name, setName,
    showNameWarning, handleNameFocus,
    username, setUsername,
    sex, setSex,
    weight, setWeight,
    height, setHeight,
    theme, setTheme,
    selectedColor, setSelectedColor,
    checked, toggleChecked,
    canvasRef, fileInputRef,
    photoPreview,
    openFilePicker,
    handlePhotoChange,
    clearCanvas,
    goBack, goNext,
    colors,
    error,
    reminder,
  };
};