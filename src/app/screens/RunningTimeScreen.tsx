import { Link } from "react-router";
import { ArrowLeft, Clock, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function RunningTimeScreen() {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");

  const pace =
    distance && time && parseFloat(distance) > 0 && parseFloat(time) > 0
      ? (() => {
          const minPerKm = parseFloat(time) / parseFloat(distance);
          const mins = Math.floor(minPerKm);
          const secs = Math.round((minPerKm - mins) * 60);
          return `${mins}:${secs.toString().padStart(2, "0")}`;
        })()
      : "--:--";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Tiempo de carrera guardado exitosamente!");
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative overflow-hidden" style={{ background: "#04111F" }}>
      {/* Ambient glow */}
      <div className="absolute top-[-60px] left-[-40px] w-[250px] h-[250px] rounded-full opacity-20 blur-[70px] pointer-events-none" style={{ background: "#1565C0" }} />
      <div className="absolute bottom-[-40px] right-[-40px] w-[200px] h-[200px] rounded-full opacity-10 blur-[60px] pointer-events-none" style={{ background: "#E63946" }} />

      {/* Header */}
      <div className="relative z-10 px-5 pt-12 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white/60 mb-5 hover:text-[#1565C0] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Inicio</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1565C0] to-[#0d47a1] flex items-center justify-center shadow-[0_0_20px_rgba(21,101,192,0.5)]">
            <Clock className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-0.5">Carrera</p>
            <h1 className="text-white text-2xl font-bold">Tiempo de carrera</h1>
          </div>
        </div>
      </div>

      {/* Pace display card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 mx-5 mt-6 rounded-2xl p-5"
        style={{
          background: "rgba(21,101,192,0.12)",
          border: "1px solid rgba(21,101,192,0.3)",
          backdropFilter: "blur(10px)",
        }}
      >
        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Ritmo promedio</p>
        <div className="flex items-baseline gap-2">
          <span
            className="text-5xl font-bold"
            style={{ color: pace === "--:--" ? "rgba(255,255,255,0.25)" : "#4FC3F7" }}
          >
            {pace}
          </span>
          <span className="text-white/40 text-sm">min/km</span>
        </div>
      </motion.div>

      {/* Formulario */}
      <div className="relative z-10 px-5 pt-6 pb-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <label htmlFor="distance" className="block text-white/60 text-xs uppercase tracking-wider mb-2 font-medium">
              Distancia (km)
            </label>
            <input
              type="number"
              id="distance"
              placeholder="Ej: 5.0"
              step="0.1"
              min="0.1"
              required
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="w-full px-4 py-4 rounded-xl text-white text-base focus:outline-none transition-all placeholder:text-white/25"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                colorScheme: "dark",
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
          >
            <label htmlFor="run-time" className="block text-white/60 text-xs uppercase tracking-wider mb-2 font-medium">
              Tiempo (minutos)
            </label>
            <input
              type="number"
              id="run-time"
              placeholder="Ej: 30"
              min="1"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-4 rounded-xl text-white text-base focus:outline-none transition-all placeholder:text-white/25"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                colorScheme: "dark",
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.29 }}
          >
            <label htmlFor="run-type" className="block text-white/60 text-xs uppercase tracking-wider mb-2 font-medium">
              Tipo de carrera
            </label>
            <select
              id="run-type"
              required
              className="w-full px-4 py-4 rounded-xl text-white text-base focus:outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                colorScheme: "dark",
              }}
            >
              <option value="" style={{ background: "#0A1F44" }}>Seleccionar tipo</option>
              <option value="suave" style={{ background: "#0A1F44" }}>Carrera suave</option>
              <option value="moderada" style={{ background: "#0A1F44" }}>Carrera moderada</option>
              <option value="intervalos" style={{ background: "#0A1F44" }}>Intervalos</option>
              <option value="sprint" style={{ background: "#0A1F44" }}>Sprints</option>
              <option value="resistencia" style={{ background: "#0A1F44" }}>Resistencia</option>
            </select>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38 }}
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-3 mt-6 transition-transform active:scale-[0.97]"
            style={{
              background: "linear-gradient(135deg, #1565C0 0%, #0d47a1 100%)",
              boxShadow: "0 0 30px rgba(21,101,192,0.45)",
            }}
          >
            <CheckCircle className="w-5 h-5" />
            <span>Guardar carrera</span>
          </motion.button>
        </form>
      </div>
    </div>
  );
}
