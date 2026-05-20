import { Link } from "react-router";
import { ArrowLeft, Activity, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export function RegisterTrainingScreen() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Entrenamiento guardado exitosamente!");
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative overflow-hidden" style={{ background: "#04111F" }}>
      {/* Ambient glow */}
      <div className="absolute top-[-60px] right-[-60px] w-[250px] h-[250px] rounded-full opacity-20 blur-[70px] pointer-events-none" style={{ background: "#E63946" }} />
      <div className="absolute bottom-[-40px] left-[-40px] w-[200px] h-[200px] rounded-full opacity-10 blur-[60px] pointer-events-none" style={{ background: "#1565C0" }} />

      {/* Header */}
      <div className="relative z-10 px-5 pt-12 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white/60 mb-5 hover:text-[#E63946] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Inicio</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E63946] to-[#c0303b] flex items-center justify-center shadow-[0_0_20px_rgba(230,57,70,0.4)]">
            <Activity className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-0.5">Fútbol</p>
            <h1 className="text-white text-2xl font-bold">Registrar entrenamiento</h1>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="relative z-10 px-5 pt-7 pb-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          {[
            {
              id: "training-type",
              label: "Tipo de entrenamiento",
              type: "select",
              options: [
                { value: "", label: "Seleccionar tipo" },
                { value: "tecnica", label: "Técnica" },
                { value: "fisica", label: "Física" },
                { value: "tactica", label: "Táctica" },
                { value: "portero", label: "Portero" },
                { value: "partido", label: "Partido de práctica" },
              ],
              delay: 0.1,
            },
            {
              id: "intensity",
              label: "Intensidad",
              type: "select",
              options: [
                { value: "", label: "Seleccionar intensidad" },
                { value: "baja", label: "Baja" },
                { value: "media", label: "Media" },
                { value: "alta", label: "Alta" },
                { value: "muy-alta", label: "Muy alta" },
              ],
              delay: 0.2,
            },
          ].map((field) => (
            <motion.div
              key={field.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: field.delay }}
            >
              <label htmlFor={field.id} className="block text-white/60 text-xs uppercase tracking-wider mb-2 font-medium">
                {field.label}
              </label>
              <select
                id={field.id}
                required
                className="w-full px-4 py-4 rounded-xl text-white text-base focus:outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  colorScheme: "dark",
                }}
              >
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value} style={{ background: "#0A1F44" }}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label htmlFor="duration" className="block text-white/60 text-xs uppercase tracking-wider mb-2 font-medium">
              Duración (minutos)
            </label>
            <input
              type="number"
              id="duration"
              placeholder="Ej: 60"
              min="1"
              required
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
            transition={{ delay: 0.35 }}
          >
            <label htmlFor="notes" className="block text-white/60 text-xs uppercase tracking-wider mb-2 font-medium">
              Notas (opcional)
            </label>
            <textarea
              id="notes"
              placeholder="¿Cómo te sentiste? ¿Qué trabajaste?"
              rows={3}
              className="w-full px-4 py-4 rounded-xl text-white text-base focus:outline-none transition-all resize-none placeholder:text-white/25"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                colorScheme: "dark",
              }}
            />
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-3 mt-6 transition-transform active:scale-[0.97]"
            style={{
              background: "linear-gradient(135deg, #E63946 0%, #c0303b 100%)",
              boxShadow: "0 0 30px rgba(230,57,70,0.4)",
            }}
          >
            <CheckCircle className="w-5 h-5" />
            <span>Guardar entrenamiento</span>
          </motion.button>
        </form>
      </div>
    </div>
  );
}
