import { Link } from "react-router";
import { ArrowLeft, TrendingUp, Activity, Clock, Calendar, Award, Target } from "lucide-react";
import { motion } from "motion/react";

export function ProgressScreen() {
  const stats = [
    {
      icon: Activity,
      label: "Entrenamientos",
      value: "24",
      subtext: "Este mes",
      accent: "#E63946",
      glow: "rgba(230,57,70,0.25)",
    },
    {
      icon: Clock,
      label: "Mejor tiempo",
      value: "28:45",
      subtext: "5 km",
      accent: "#4FC3F7",
      glow: "rgba(79,195,247,0.25)",
    },
    {
      icon: Calendar,
      label: "Último entreno",
      value: "Hoy",
      subtext: "Técnica · 60 min",
      accent: "#4CAF50",
      glow: "rgba(76,175,80,0.25)",
    },
  ];

  const weeklyData = [
    { day: "L", completed: true },
    { day: "M", completed: true },
    { day: "X", completed: true },
    { day: "J", completed: false },
    { day: "V", completed: true },
    { day: "S", completed: false },
    { day: "D", completed: false },
  ];

  const achievements = [
    { icon: Award, text: "Primera semana completada", unlocked: true },
    { icon: Target, text: "10 entrenamientos completados", unlocked: true },
    { icon: TrendingUp, text: "Mejor tiempo personal", unlocked: false },
  ];

  return (
    <div className="min-h-screen max-w-md mx-auto relative overflow-hidden pb-10" style={{ background: "#04111F" }}>
      {/* Ambient glows */}
      <div className="absolute top-[-40px] right-[-40px] w-[220px] h-[220px] rounded-full opacity-20 blur-[70px] pointer-events-none" style={{ background: "#0A7B3E" }} />
      <div className="absolute bottom-[10%] left-[-40px] w-[180px] h-[180px] rounded-full opacity-10 blur-[60px] pointer-events-none" style={{ background: "#E63946" }} />

      {/* Header */}
      <div className="relative z-10 px-5 pt-12 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white/60 mb-5 hover:text-[#4CAF50] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Inicio</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A7B3E] to-[#065f2e] flex items-center justify-center shadow-[0_0_20px_rgba(10,123,62,0.45)]">
            <TrendingUp className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-0.5">Rendimiento</p>
            <h1 className="text-white text-2xl font-bold">Mi progreso</h1>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-5 pt-6 space-y-5">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="rounded-2xl p-4 flex flex-col gap-2"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: `1px solid ${stat.accent}30`,
                  boxShadow: `0 0 20px ${stat.glow}`,
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${stat.accent}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.accent }} strokeWidth={2.5} />
                </div>
                <p className="text-white font-bold text-xl leading-none">{stat.value}</p>
                <p className="text-white/40 text-xs leading-tight">{stat.subtext}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Weekly activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p className="text-white/60 text-xs uppercase tracking-wider font-medium mb-4">
            Actividad semanal
          </p>
          <div className="flex justify-between">
            {weeklyData.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all"
                  style={{
                    background: day.completed ? "linear-gradient(135deg, #E63946, #c0303b)" : "rgba(255,255,255,0.06)",
                    color: day.completed ? "#fff" : "rgba(255,255,255,0.3)",
                    boxShadow: day.completed ? "0 0 12px rgba(230,57,70,0.5)" : "none",
                  }}
                >
                  {day.day}
                </div>
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: day.completed ? "#4CAF50" : "rgba(255,255,255,0.1)" }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Monthly goal progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="flex justify-between items-center mb-3">
            <p className="text-white/60 text-xs uppercase tracking-wider font-medium">Objetivo mensual</p>
            <span className="text-white font-bold text-sm">80%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80%" }}
              transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #E63946, #FF6B35)" }}
            />
          </div>
          <p className="text-white/30 text-xs mt-2">24 de 30 entrenamientos</p>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p className="text-white/60 text-xs uppercase tracking-wider font-medium mb-4">Logros</p>
          <div className="space-y-3">
            {achievements.map((a, i) => {
              const Icon = a.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all"
                  style={{
                    background: a.unlocked ? "rgba(230,57,70,0.08)" : "rgba(255,255,255,0.03)",
                    border: a.unlocked ? "1px solid rgba(230,57,70,0.2)" : "1px solid rgba(255,255,255,0.05)",
                    opacity: a.unlocked ? 1 : 0.45,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: a.unlocked ? "rgba(230,57,70,0.2)" : "rgba(255,255,255,0.06)",
                    }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: a.unlocked ? "#E63946" : "rgba(255,255,255,0.3)" }}
                    />
                  </div>
                  <p
                    className="text-sm font-medium"
                    style={{ color: a.unlocked ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)" }}
                  >
                    {a.text}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Motivation banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="rounded-2xl p-6 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(230,57,70,0.25) 0%, rgba(192,48,59,0.15) 100%)",
            border: "1px solid rgba(230,57,70,0.25)",
            boxShadow: "0 0 40px rgba(230,57,70,0.1)",
          }}
        >
          <p className="text-white font-bold text-lg mb-1">¡Sigue así, campeón!</p>
          <p className="text-white/50 text-sm">Estás un 80% más cerca de tu objetivo mensual</p>
        </motion.div>
      </div>
    </div>
  );
}
