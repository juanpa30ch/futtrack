import { Link } from "react-router";
import { Activity, Clock, TrendingUp, ChevronRight, Zap } from "lucide-react";
import { motion } from "motion/react";
import logoImage from "figma:asset/d733b89f78840b334573d29889cc9b50332bbfbf.png";

const buttons = [
  {
    to: "/register-training",
    icon: Activity,
    text: "Registrar entrenamiento",
    sub: "Técnica, física y más",
    gradient: "from-[#E63946] to-[#c0303b]",
    glow: "shadow-[0_0_30px_rgba(230,57,70,0.35)]",
    delay: 0.3,
  },
  {
    to: "/running-time",
    icon: Clock,
    text: "Tiempo de carrera",
    sub: "Ritmo y distancia",
    gradient: "from-[#1565C0] to-[#0d47a1]",
    glow: "shadow-[0_0_30px_rgba(21,101,192,0.4)]",
    delay: 0.45,
  },
  {
    to: "/progress",
    icon: TrendingUp,
    text: "Ver progreso",
    sub: "Estadísticas y logros",
    gradient: "from-[#0A7B3E] to-[#065f2e]",
    glow: "shadow-[0_0_30px_rgba(10,123,62,0.4)]",
    delay: 0.6,
  },
];

export function HomeScreen() {
  return (
    <div className="min-h-screen max-w-md mx-auto relative overflow-hidden flex flex-col" style={{ background: "#04111F" }}>
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-80px] left-[-80px] w-[320px] h-[320px] rounded-full opacity-25 blur-[80px]"
          style={{ background: "#E63946" }}
        />
        <div
          className="absolute top-[10%] right-[-60px] w-[200px] h-[200px] rounded-full opacity-15 blur-[60px]"
          style={{ background: "#1565C0" }}
        />
        <div
          className="absolute bottom-[15%] left-[-40px] w-[200px] h-[200px] rounded-full opacity-15 blur-[70px]"
          style={{ background: "#E63946" }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Top status bar spacer */}
      <div className="h-10" />

      {/* Header badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex justify-center mt-2"
      >
        <div
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border"
          style={{
            background: "rgba(230,57,70,0.12)",
            borderColor: "rgba(230,57,70,0.3)",
          }}
        >
          <Zap className="w-3.5 h-3.5 text-[#E63946]" strokeWidth={2.5} />
          <span className="text-[#E63946] text-xs tracking-widest uppercase font-semibold">
            Modo Élite
          </span>
        </div>
      </motion.div>

      {/* Logo section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        className="flex flex-col items-center mt-8 mb-6 relative"
      >
        {/* Glow ring behind logo */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full blur-[50px] opacity-30"
          style={{ background: "radial-gradient(circle, #E63946 0%, transparent 70%)" }}
        />
        <div
          className="relative rounded-3xl p-1 mb-4"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          <img
            src={logoImage}
            alt="FutTrack Logo"
            className="w-52 h-auto relative z-10"
          />
        </div>

        <p className="text-white/40 text-sm tracking-wider mt-1">
          Tu rendimiento. Tu historia.
        </p>
      </motion.div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mx-8 mb-8"
      >
        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(230,57,70,0.5) 30%, rgba(230,57,70,0.5) 70%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Action buttons */}
      <div className="flex-1 px-5 space-y-3 pb-10">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.22 }}
          className="text-white/30 text-xs uppercase tracking-widest font-medium text-center mb-5"
        >
          ¿Qué vas a hacer hoy?
        </motion.p>

        {buttons.map((btn) => {
          const Icon = btn.icon;
          return (
            <motion.div
              key={btn.to}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: btn.delay, ease: "easeOut" }}
            >
              <Link
                to={btn.to}
                className={`flex items-center gap-4 w-full px-5 py-4 rounded-2xl relative overflow-hidden group transition-transform duration-200 active:scale-[0.97] ${btn.glow}`}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* Left accent bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-gradient-to-b ${btn.gradient}`}
                />

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${btn.gradient} flex-shrink-0`}
                >
                  <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-base leading-tight">
                    {btn.text}
                  </p>
                  <p className="text-white/45 text-sm mt-0.5 truncate">{btn.sub}</p>
                </div>

                {/* Chevron */}
                <ChevronRight
                  className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors flex-shrink-0"
                  strokeWidth={2}
                />

                {/* Hover glow sweep */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-r ${btn.gradient}`}
                />
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom ornament */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex justify-center items-center gap-2 pb-8"
      >
        <div className="w-6 h-px bg-white/15 rounded-full" />
        <div className="w-2 h-2 rounded-full bg-[#E63946] opacity-60" />
        <div className="w-6 h-px bg-white/15 rounded-full" />
      </motion.div>
    </div>
  );
}
